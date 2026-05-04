import { CheckCircle2 } from "lucide-react";

import { auth } from "@/lib/auth";
import { PLAN_LIMITS } from "@/lib/plans";
import { PricingActions } from "@/components/marketing/pricing-actions";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const planFeatures = {
  FREE: ["100MB max file size", "3 minute max clip length", "5 daily exports", "24 hour retention"],
  PRO: [
    "2GB max file size",
    "60 minute max clip length",
    "Priority queue",
    "Bulk clipping",
    "30 day retention",
  ],
};

export default async function PricingPage() {
  const session = await auth();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <Badge>Pricing</Badge>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Plans built for practical clipping workflows</h1>
        <p className="mt-4 text-muted-foreground">
          Free is ideal for lightweight tasks. Pro adds longer clips, batch exports, and a faster queue.
        </p>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Free</CardTitle>
            <p className="text-sm text-muted-foreground">For quick one-off exports and basic review workflows.</p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="text-4xl font-semibold">$0</div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {planFeatures.FREE.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card className="border-primary/30 shadow-spotlight">
          <CardHeader>
            <CardTitle className="text-2xl">Pro</CardTitle>
            <p className="text-sm text-muted-foreground">For teams and creators who need volume, speed, and longer retention.</p>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="text-4xl font-semibold">$19<span className="text-base text-muted-foreground">/month</span></div>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {planFeatures.PRO.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <PricingActions
              isSignedIn={Boolean(session?.user)}
              currentPlan={session?.user.plan ?? "FREE"}
              hasPortal={Boolean(session?.user)}
            />
          </CardContent>
        </Card>
      </div>
      <div className="mt-10 rounded-3xl border border-border/80 bg-muted/40 p-6 text-sm text-muted-foreground">
        Free quality: standard export. Pro quality: standard or high, plus batch jobs and priority processing.
        Exports are retained for {PLAN_LIMITS.FREE.retentionHours} hours on Free and {PLAN_LIMITS.PRO.retentionHours / 24} days on Pro.
      </div>
    </div>
  );
}
