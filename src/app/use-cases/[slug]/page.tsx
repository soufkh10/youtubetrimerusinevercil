import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCasePages } from "@/lib/content";

export function generateStaticParams() {
  return useCasePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = useCasePages.find((item) => item.slug === slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function UseCasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = useCasePages.find((item) => item.slug === slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge variant="secondary">Use case</Badge>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{page.title}</h1>
      <p className="mt-4 max-w-3xl text-muted-foreground">{page.description}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {page.steps.map((step, index) => (
          <Card key={step}>
            <CardHeader>
              <div className="text-sm font-medium text-primary">Step {index + 1}</div>
              <CardTitle className="text-xl">{step}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                ClipPilot keeps the workflow simple while preserving clear rights messaging.
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/app">Open ClipPilot</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/tools/video-trimmer">Explore tool pages</Link>
        </Button>
      </div>
    </div>
  );
}
