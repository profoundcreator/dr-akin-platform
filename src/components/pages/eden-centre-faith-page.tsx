"use client";

import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";

export function EdenCentreFaithPage() {
  return (
    <PageShell>
      <section className="ploy-section">
        <div className="ploy-container mx-auto max-w-2xl space-y-6 text-center">
          <Reveal>
            <p className="ploy-kicker">Faith · Eden Centre</p>
            <Heading as="h1" size="section">
              The Cosmopolitan Eden Centre
            </Heading>
            <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)]">
              Eden Centre is the spiritual home that powers AGORA. Full storytelling for this platform
              is coming shortly.
            </p>
            <Button variant="primary" showArrow href="/faith/agora" className="mt-4">
              Explore AGORA
            </Button>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}