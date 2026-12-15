"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <Eyebrow className="text-destructive">Page error</Eyebrow>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        This page couldn&apos;t load
      </h1>
      <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
        An unexpected error interrupted rendering. Retry this view or return to
        the homepage.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button type="button" size="lg" onClick={reset}>
          Retry page
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </div>
  );
}
