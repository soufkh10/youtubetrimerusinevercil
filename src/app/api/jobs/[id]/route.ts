import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { deleteStorageObject, getDownloadUrl } from "@/lib/storage";
import { prisma } from "@/lib/prisma";
import { getMediaJobForViewer } from "@/server/jobs/service";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth();
    const { id } = await params;
    const job = await getMediaJobForViewer({
      jobId: id,
      userId: session?.user.id,
    });

    return NextResponse.json({
      job: {
        id: job.id,
        status: job.status,
        errorMessage: job.errorMessage,
        title: job.title,
        outputFormat: job.outputFormat,
        outputUrl: job.outputObjectKey ? await getDownloadUrl(job.outputObjectKey) : null,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to load job." },
      { status: 404 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Sign in required." }, { status: 401 });
    }

    const { id } = await params;
    const job = await prisma.mediaJob.findUnique({
      where: { id },
    });

    if (!job || job.userId !== session.user.id) {
      return NextResponse.json({ error: "Job not found." }, { status: 404 });
    }

    if (job.outputObjectKey) {
      await deleteStorageObject(job.outputObjectKey);
    }

    if (job.uploadedObjectKey) {
      await deleteStorageObject(job.uploadedObjectKey);
    }

    await prisma.mediaJob.update({
      where: { id },
      data: {
        status: "DELETED",
        outputObjectKey: null,
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to delete job." },
      { status: 400 },
    );
  }
}
