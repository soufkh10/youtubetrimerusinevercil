import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toolPages } from "@/lib/content";

export function generateStaticParams() {
  return toolPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = toolPages.find((item) => item.slug === slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = toolPages.find((item) => item.slug === slug);

  if (!page) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <Badge>{page.title}</Badge>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{page.hero}</h1>
      <p className="mt-4 max-w-3xl text-muted-foreground">{page.description}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {page.features.map((feature) => (
          <Card key={feature}>
            <CardHeader>
              <CardTitle className="text-lg">{feature}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
      <div className="mt-10 space-y-4">
        {page.faq.map((item) => (
          <Card key={item.question}>
            <CardHeader>
              <CardTitle className="text-xl">{item.question}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.answer}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/app">Open the editor</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/pricing">See plan limits</Link>
        </Button>
      </div>
    </div>
  );
}
