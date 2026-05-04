import { Plan } from "@prisma/client";
import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { createMediaJobs, getPlanFromSession } from "@/server/jobs/service";
import { hashIp } from "@/server/usage";

function getRequestIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() ?? null;
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    const payload = await request.json();
    const jobs = await createMediaJobs({
      payload,
      userId: session?.user.id,
      userPlan: getPlanFromSession(session?.user.plan ?? Plan.FREE),
      ipHash: hashIp(getRequestIp(request)),
    });

    return NextResponse.json({
      jobs: jobs.map((job) => ({
        id: job.id,
        status: job.status,
        outputUrl: null,
        errorMessage: job.errorMessage,
        title: job.title,
        outputFormat: job.outputFormat,
      })),
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create job." },
      { status: 400 },
    );
  }
}
