import { describe, expect, it } from "vitest";

import { formatMsToTimestamp, parseTimestampToMs } from "@/lib/time";

describe("timestamp utilities", () => {
  it("parses millisecond precision timestamps", () => {
    expect(parseTimestampToMs("00:01:02.345")).toBe(62_345);
  });

  it("formats milliseconds back into timestamp strings", () => {
    expect(formatMsToTimestamp(62_345)).toBe("00:01:02.345");
  });

  it("throws for invalid timestamps", () => {
    expect(() => parseTimestampToMs("bad-input")).toThrow("Use HH:MM:SS.mmm format.");
  });
});
