import { redirect } from "next/navigation";

import { DashboardList } from "@/components/dashboard/dashboard-list";
import { auth } from "@/lib/auth";
import { getDownloadUrl } from "@/lib/storage";
import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/sign-in?next=/dashboard");
  }

  const jobs = await prisma.mediaJob.findMany({
    where: {
      userId: session.user.id,
      status: {
        not: "DELETED",
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const jobsWithUrls = await Promise.all(
    jobs.map(async (job) => ({
      id: job.id,
      title: job.title,
      thumbnailUrl: job.thumbnailUrl,
      status: job.status,
      createdAt: job.createdAt.toISOString(),
      startMs: job.startMs,
      endMs: job.endMs,
      outputFormat: job.outputFormat,
      outputSizeBytes: job.outputSizeBytes ? Number(job.outputSizeBytes) : null,
      downloadUrl: job.outputObjectKey ? await getDownloadUrl(job.outputObjectKey) : null,
    })),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight">Export dashboard</h1>
        <p className="text-muted-foreground">
          Review previous jobs, grab completed downloads, or remove old clips from storage.
        </p>
      </div>
      <DashboardList jobs={jobsWithUrls} />
    </div>
  );
}
