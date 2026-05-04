import { Plan } from "@prisma/client";

import { auth } from "@/lib/auth";
import { EditorWorkspace } from "@/components/editor/editor-workspace";

export default async function EditorPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <EditorWorkspace
        initialSourceUrl={params.source}
        userPlan={session?.user.plan ?? Plan.FREE}
        isSignedIn={Boolean(session?.user)}
      />
    </div>
  );
}
