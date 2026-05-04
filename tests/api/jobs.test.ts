import { OutputFormat, OutputQuality, Plan, SourceType } from "@prisma/client";
import { describe, expect, it } from "vitest";

import { validateCreateJobPayload } from "@/server/validation/jobs";

describe("job validation", () => {
  it("accepts a valid free-plan job", () => {
    const result = validateCreateJobPayload(
      {
        sourceType: SourceType.UPLOAD,
        sourceUrl: "https://example.com/input.mp4",
        uploadedObjectKey: "uploads/test.mp4",
        outputFormat: OutputFormat.MP4,
        outputQuality: OutputQuality.STANDARD,
        rightsConfirmed: true,
        fileSizeBytes: 50 * 1024 * 1024,
        ranges: [{ start: "00:00:00.000", end: "00:00:30.000" }],
      },
      Plan.FREE,
    );

    expect(result.normalizedRanges[0]).toEqual({ startMs: 0, endMs: 30_000 });
  });

  it("rejects youtube export jobs", () => {
    expect(() =>
      validateCreateJobPayload(
        {
          sourceType: SourceType.YOUTUBE_PREVIEW,
          sourceUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          outputFormat: OutputFormat.MP4,
          outputQuality: OutputQuality.STANDARD,
          rightsConfirmed: true,
          ranges: [{ start: "00:00:00.000", end: "00:00:30.000" }],
        },
        Plan.FREE,
      ),
    ).toThrow(/YouTube links can be previewed/);
  });

  it("rejects ranges that exceed the free plan limit", () => {
    expect(() =>
      validateCreateJobPayload(
        {
          sourceType: SourceType.UPLOAD,
          sourceUrl: "https://example.com/input.mp4",
          uploadedObjectKey: "uploads/test.mp4",
          outputFormat: OutputFormat.MP4,
          outputQuality: OutputQuality.STANDARD,
          rightsConfirmed: true,
          ranges: [{ start: "00:00:00.000", end: "00:03:30.000" }],
        },
        Plan.FREE,
      ),
    ).toThrow(/clip length exceeds/);
  });

  it("rejects bulk jobs for free users", () => {
    expect(() =>
      validateCreateJobPayload(
        {
          sourceType: SourceType.UPLOAD,
          sourceUrl: "https://example.com/input.mp4",
          uploadedObjectKey: "uploads/test.mp4",
          outputFormat: OutputFormat.MP4,
          outputQuality: OutputQuality.STANDARD,
          rightsConfirmed: true,
          ranges: [
            { start: "00:00:00.000", end: "00:00:30.000" },
            { start: "00:01:00.000", end: "00:01:30.000" },
          ],
        },
        Plan.FREE,
      ),
    ).toThrow(/Bulk clipping/);
  });
});
