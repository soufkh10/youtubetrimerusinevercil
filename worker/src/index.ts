import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";

import { MediaJobStatus, OutputFormat, OutputQuality, SourceType } from "@prisma/client";
import { Worker } from "bullmq";

import { prisma } from "@/lib/prisma";
import {
  buildObjectKey,
  cleanupTempFile,
  downloadObjectToTempFile,
  uploadBufferToStorage,
} from "@/lib/storage";
import { getRedis } from "@/lib/redis";
import { TRIM_QUEUE_NAME } from "@/server/queue";

type TrimQueuePayload = {
  jobId: string;
  priority: number;
};

async function ensureTempDir() {
  const directory = path.join(tmpdir(), "clippilot-worker");
  await mkdir(directory, { recursive: true });
  return directory;
}

async function downloadDirectUrlToTempFile(sourceUrl: string) {
  const directory = await ensureTempDir();
  const filePath = path.join(directory, `${randomUUID()}-${path.basename(new URL(sourceUrl).pathname) || "source.bin"}`);
  const response = await fetch(sourceUrl);

  if (!response.ok) {
    throw new Error(`Unable to fetch direct media URL (${response.status}).`);
  }

  const arrayBuffer = await response.arrayBuffer();
  await writeFile(filePath, Buffer.from(arrayBuffer));
  return filePath;
}

function ffmpegTimestamp(ms: number) {
  return (ms / 1000).toFixed(3);
}

function runFfmpeg(args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const child = spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";

    child.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }

      reject(new Error(stderr.trim() || "FFmpeg failed."));
    });
  });
}

async function trimMedia({
  inputPath,
  outputPath,
  startMs,
  endMs,
  outputFormat,
  outputQuality,
}: {
  inputPath: string;
  outputPath: string;
  startMs: number;
  endMs: number;
  outputFormat: OutputFormat;
  outputQuality: OutputQuality;
}) {
  const baseArgs = ["-y", "-ss", ffmpegTimestamp(startMs), "-to", ffmpegTimestamp(endMs), "-i", inputPath];

  if (outputFormat === OutputFormat.MP3) {
    await runFfmpeg([...baseArgs, "-vn", "-acodec", "libmp3lame", "-b:a", "192k", outputPath]);
    return;
  }

  try {
    await runFfmpeg([...baseArgs, "-c", "copy", outputPath]);
    return;
  } catch {
    if (outputFormat === OutputFormat.MP4) {
      await runFfmpeg([
        ...baseArgs,
        "-c:v",
        "libx264",
        "-preset",
        "veryfast",
        "-crf",
        outputQuality === OutputQuality.HIGH ? "22" : "27",
        "-c:a",
        "aac",
        "-movflags",
        "+faststart",
        outputPath,
      ]);
      return;
    }

    await runFfmpeg([
      ...baseArgs,
      "-c:v",
      "libvpx-vp9",
      "-crf",
      outputQuality === OutputQuality.HIGH ? "28" : "34",
      "-b:v",
      "0",
      "-c:a",
      "libopus",
      outputPath,
    ]);
  }
}

async function processTrimJob(jobId: string) {
  const job = await prisma.mediaJob.findUnique({
    where: { id: jobId },
  });

  if (!job) {
    throw new Error("Media job not found.");
  }

  await prisma.mediaJob.update({
    where: { id: job.id },
    data: {
      status: MediaJobStatus.PROCESSING,
      errorMessage: null,
    },
  });

  let inputPath: string | null = null;
  let outputPath: string | null = null;

  try {
    if (job.sourceType === SourceType.UPLOAD) {
      if (!job.uploadedObjectKey) {
        throw new Error("Uploaded media key is missing.");
      }

      inputPath = await downloadObjectToTempFile(job.uploadedObjectKey);
    } else if (job.sourceType === SourceType.DIRECT_MEDIA_URL) {
      inputPath = await downloadDirectUrlToTempFile(job.sourceUrl);
    } else {
      throw new Error("YouTube preview jobs cannot be processed for export.");
    }

    const directory = await ensureTempDir();
    const extension =
      job.outputFormat === OutputFormat.MP4
        ? ".mp4"
        : job.outputFormat === OutputFormat.WEBM
          ? ".webm"
          : ".mp3";
    outputPath = path.join(directory, `${job.id}${extension}`);

    await trimMedia({
      inputPath,
      outputPath,
      startMs: job.startMs,
      endMs: job.endMs,
      outputFormat: job.outputFormat,
      outputQuality: job.outputQuality,
    });

    const buffer = await readFile(outputPath);
    const key = buildObjectKey("exports", `${job.id}${extension}`);
    const contentType =
      job.outputFormat === OutputFormat.MP4
        ? "video/mp4"
        : job.outputFormat === OutputFormat.WEBM
          ? "video/webm"
          : "audio/mpeg";

    await uploadBufferToStorage({
      key,
      body: buffer,
      contentType,
    });

    const outputStats = await stat(outputPath);

    await prisma.mediaJob.update({
      where: { id: job.id },
      data: {
        status: MediaJobStatus.COMPLETED,
        outputObjectKey: key,
        outputSizeBytes: BigInt(outputStats.size),
        errorMessage: null,
      },
    });
  } catch (error) {
    await prisma.mediaJob.update({
      where: { id: job.id },
      data: {
        status: MediaJobStatus.FAILED,
        errorMessage: error instanceof Error ? error.message : "Worker processing failed.",
      },
    });
    throw error;
  } finally {
    if (inputPath) {
      await cleanupTempFile(inputPath);
    }

    if (outputPath) {
      await rm(outputPath, { force: true });
    }
  }
}

async function main() {
  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL must be configured for the worker.");
  }

  const worker = new Worker<TrimQueuePayload>(
    TRIM_QUEUE_NAME,
    async (job) => {
      await processTrimJob(job.data.jobId);
    },
    {
      connection: getRedis(),
      concurrency: 2,
    },
  );

  worker.on("completed", (job) => {
    console.log(`Completed trim job ${job.id}`);
  });

  worker.on("failed", (job, error) => {
    console.error(`Failed trim job ${job?.id}:`, error.message);
  });

  console.log("ClipPilot worker started.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
