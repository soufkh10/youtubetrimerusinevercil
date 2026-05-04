import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { handleStripeWebhook } from "@/server/billing/stripe";

export async function POST(request: Request) {
  try {
    const signature = (await headers()).get("stripe-signature");

    if (!signature) {
      return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });
    }

    const body = await request.text();
    await handleStripeWebhook(signature, body);

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Webhook handling failed." },
      { status: 400 },
    );
  }
}
