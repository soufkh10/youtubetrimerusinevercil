import { Plan } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getPlanLimits } from "@/lib/plans";
import { createUploadTarget } from "@/lib/storage";

const uploadSchema = z.object({
  fileName: z.string().min(1),
  contentType: z.string().min(1),
  fileSizeBytes: z.number().int().positive(),
});

export async function POST(request: Request) {
  try {
    const session = await auth();
    const payload = uploadSchema.parse(await request.json());
    const plan = session?.user.plan ?? Plan.FREE;
    const limits = getPlanLimits(plan);

    if (payload.fileSizeBytes > limits.maxFileSizeBytes) {
      return NextResponse.json(
        { error: "This file exceeds the maximum size for your plan." },
        { status: 400 },
      );
    }

    const upload = await createUploadTarget(payload.fileName, payload.contentType);

    return NextResponse.json({ upload });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to prepare upload." },
      { status: 400 },
    );
  }
}
