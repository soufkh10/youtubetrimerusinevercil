import { NextResponse } from "next/server";
import { z } from "zod";

import { resolveMediaMetadata } from "@/server/media/metadata";

export async function POST(request: Request) {
  try {
    const { sourceUrl } = z
      .object({ sourceUrl: z.string().url() })
      .parse(await request.json());

    const metadata = await resolveMediaMetadata(sourceUrl);
    return NextResponse.json({ metadata });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to inspect media URL." },
      { status: 400 },
    );
  }
}
