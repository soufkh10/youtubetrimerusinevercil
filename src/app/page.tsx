import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { HeroIntake } from "@/components/marketing/hero-intake";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { audiencePills, faqItems, featureCards, howItWorks } from "@/lib/content";

export default function LandingPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
        <div className="space-y-8">
          <div className="flex flex-wrap gap-3">
            <Badge>Production-ready MVP</Badge>
            <Badge variant="secondary">Rights confirmation built in</Badge>
          </div>
          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
              Clip, preview, and deliver short-form moments without leaving the browser.
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              ClipPilot helps creators, students, marketers, and teams pull precise moments
              from media they own or are allowed to process. Preview public YouTube embeds,
              trim uploaded files, and manage exports from one dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
            {audiencePills.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border/70 bg-background/70 px-4 py-2"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/app">
                Start clipping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">View plans</Link>
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-x-12 top-0 h-36 rounded-full bg-primary/20 blur-3xl" />
          <HeroIntake />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featureCards.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="h-full bg-card/80 backdrop-blur">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-3">
            <Badge variant="secondary">How it works</Badge>
            <h2 className="text-3xl font-semibold tracking-tight">Move from source to export in four steps</h2>
            <p className="text-muted-foreground">
              The editor is designed for fast turnaround while keeping rights language clear and
              export rules explicit.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {howItWorks.map((step, index) => (
              <Card key={step} className="bg-muted/40">
                <CardHeader>
                  <div className="text-sm font-medium text-primary">0{index + 1}</div>
                  <CardTitle className="text-xl">{step}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Card className="overflow-hidden bg-foreground text-background">
          <CardContent className="grid gap-8 p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="space-y-3">
              <Badge className="bg-background/10 text-background">Pricing teaser</Badge>
              <h2 className="text-3xl font-semibold tracking-tight">Start free, upgrade when your queue gets serious</h2>
              <p className="max-w-2xl text-sm text-background/80">
                Free covers lightweight export needs with standard quality and short retention.
                Pro unlocks batch clipping, longer clips, higher quality, and priority processing.
              </p>
            </div>
            <Button asChild variant="secondary" size="lg">
              <Link href="/pricing">Compare plans</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-3">
          <Badge variant="secondary">FAQ</Badge>
          <h2 className="text-3xl font-semibold tracking-tight">Common questions</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {faqItems.map((item) => (
            <Card key={item.question}>
              <CardHeader>
                <CardTitle className="flex items-start gap-3 text-xl">
                  <CheckCircle2 className="mt-1 h-5 w-5 text-primary" />
                  <span>{item.question}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.answer}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
