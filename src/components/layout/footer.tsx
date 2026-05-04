import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-background/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm text-muted-foreground sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div className="space-y-3">
          <p className="text-base font-semibold text-foreground">ClipPilot</p>
          <p>
            Browser-based clipping for media you own or are authorized to process. You are
            responsible for confirming rights before export.
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-medium text-foreground">Product</p>
          <Link href="/app" className="block transition hover:text-foreground">
            Editor
          </Link>
          <Link href="/pricing" className="block transition hover:text-foreground">
            Pricing
          </Link>
          <Link href="/dashboard" className="block transition hover:text-foreground">
            Dashboard
          </Link>
        </div>
        <div className="space-y-2">
          <p className="font-medium text-foreground">Legal</p>
          <Link href="/privacy" className="block transition hover:text-foreground">
            Privacy
          </Link>
          <Link href="/terms" className="block transition hover:text-foreground">
            Terms
          </Link>
          <Link href="/disclaimer" className="block transition hover:text-foreground">
            Disclaimer
          </Link>
          <Link href="/dmca" className="block transition hover:text-foreground">
            DMCA / Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
