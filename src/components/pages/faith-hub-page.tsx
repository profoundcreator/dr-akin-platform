"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { OptimizedImage } from "@/components/ui/optimized-image";
import type { PageContent } from "@/data/site-content";
import { ECOSYSTEM_PILLARS } from "@/data/ecosystem";
import { AGORA_STEWARD_PORTRAIT, AGORA_TAGLINE } from "@/data/faith-agora";
import { EDEN_LEADER_PORTRAIT, EDEN_MISSION_THEME } from "@/data/faith-eden-centre";
import { FAITH_HUB_HERO, FAITH_HUB_HERO_OBJECT_CLASS } from "@/data/faith-hub";
import { PUBLIC_NAME } from "@/data/person-identity";

const FAITH_PLATFORMS = ECOSYSTEM_PILLARS.find((pillar) => pillar.id === "faith")?.platforms ?? [];

const FAITH_PLATFORM_VISUALS: Record<string, { image: string; subtitle: string }> = {
  agora: { image: AGORA_STEWARD_PORTRAIT, subtitle: AGORA_TAGLINE },
  "eden-centre": { image: EDEN_LEADER_PORTRAIT, subtitle: EDEN_MISSION_THEME },
};

interface FaithHubPageProps {
  content: PageContent;
}

export function FaithHubPage({ content }: FaithHubPageProps) {
  return (
    <PageShell>
      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)]">
        <div className="mx-auto grid max-w-[var(--ploy-canvas-wide)] lg:grid-cols-[1.08fr_0.92fr]">
          <div className="flex flex-col justify-center px-6 py-14 md:px-10 md:py-20 lg:px-14 lg:py-24 xl:px-20">
            <Reveal className="max-w-4xl space-y-8">
              <p className="ploy-eyebrow max-w-2xl">{content.kicker}</p>
              <Heading as="h1" size="display" className="ploy-text-balance">
                {content.headline}
                {content.headlineSecondary && (
                  <span className="block text-[var(--ploy-text-secondary)]">
                    {content.headlineSecondary}
                  </span>
                )}
              </Heading>
              <p className="max-w-2xl text-lg leading-relaxed text-[var(--ploy-text-secondary)] md:text-xl">
                {content.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {content.cta && (
                  <Button variant="primary" showArrow href={content.cta.href}>
                    {content.cta.label}
                  </Button>
                )}
                {content.secondaryCta && (
                  <Button variant="secondary" showArrow href={content.secondaryCta.href}>
                    {content.secondaryCta.label}
                  </Button>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.15}
            className="relative min-h-[28rem] overflow-x-hidden border-t border-[var(--ploy-border-primary)] bg-[var(--ploy-background-secondary)] lg:min-h-[32rem] lg:border-l lg:border-t-0"
          >
            <OptimizedImage
              src={FAITH_HUB_HERO}
              alt={PUBLIC_NAME}
              priority
              width={960}
              height={1200}
              className={`absolute inset-0 size-full object-cover ${FAITH_HUB_HERO_OBJECT_CLASS}`}
            />
            <div
              className="absolute right-0 top-0 h-24 w-3 bg-[var(--ploy-accent-primary)]"
              aria-hidden="true"
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-neutral-inverse)] px-6 py-20 text-[var(--ploy-text-inverse)] md:px-10 md:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
          <Reveal className="mb-14 max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--ploy-text-inverse)]/60">
              Two platforms
            </p>
            <Heading as="h2" size="section" tone="inverse" className="ploy-text-balance">
              AGORA and Eden Centre serve distinct roles in the same kingdom agenda.
            </Heading>
          </Reveal>

          <div className="border-t border-[var(--ploy-text-inverse)]/15">
            {FAITH_PLATFORMS.map((platform, i) => {
              const visual = FAITH_PLATFORM_VISUALS[platform.id];
              return (
                <Reveal key={platform.id} delay={i * 0.05}>
                  <div className="grid gap-8 border-b border-[var(--ploy-text-inverse)]/15 py-10 lg:grid-cols-[12rem_1fr_auto] lg:items-start lg:gap-10">
                    {visual && (
                      <div className="relative aspect-[4/5] w-full max-w-[12rem] overflow-hidden bg-[var(--ploy-text-inverse)]/10">
                        <OptimizedImage
                          src={visual.image}
                          alt=""
                          width={480}
                          height={600}
                          className="size-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-2">
                      <span className="font-serif text-3xl text-[var(--ploy-accent-primary)] md:text-4xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <Heading as="h3" size="card" tone="inverse">
                        {platform.name}
                      </Heading>
                      {visual && (
                        <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[var(--ploy-text-inverse)]/60">
                          {visual.subtitle}
                        </p>
                      )}
                      <p className="max-w-2xl leading-relaxed text-[var(--ploy-text-inverse)]/75">
                        {platform.summary}
                      </p>
                      {platform.externalWebsite && (
                        <a
                          href={platform.externalWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm text-[var(--ploy-text-inverse)]/70 underline decoration-[var(--ploy-text-inverse)]/25 underline-offset-4 hover:text-[var(--ploy-text-inverse)] hover:decoration-[var(--ploy-text-inverse)]"
                        >
                          Official website
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <a
                      href={platform.href}
                      className="inline-flex shrink-0 items-center gap-2 self-start text-sm font-semibold text-[var(--ploy-text-inverse)] underline decoration-[var(--ploy-text-inverse)]/30 underline-offset-4 transition-colors hover:decoration-[var(--ploy-text-inverse)]"
                    >
                      Read more
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {content.sections.map((section, i) => (
        <section
          key={section.title}
          className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
        >
          <Reveal delay={i * 0.05} className="mx-auto max-w-3xl space-y-4">
            <p className="ploy-eyebrow">How they connect</p>
            <Heading as="h2" size="section">
              {section.title}
            </Heading>
            <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)]">{section.body}</p>
          </Reveal>
        </section>
      ))}
    </PageShell>
  );
}