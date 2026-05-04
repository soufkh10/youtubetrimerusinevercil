import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { createBillingPortalSession } from "@/server/billing/stripe";

export async function POST() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Sign in required." }, { status: 401 });
    }

    const portalSession = await createBillingPortalSession(session.user.id);
    return NextResponse.json({ url: portalSession.url });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create billing portal session." },
      { status: 400 },
    );
  }
}
