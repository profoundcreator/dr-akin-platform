"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import {
  AGORA_CAPSTONE_HEADLINE,
  AGORA_CAPSTONE_INTRO,
  AGORA_CAPSTONE_SECTORS,
  AGORA_CORE_EXPRESSIONS,
  AGORA_EXTERNAL_SITE,
  AGORA_HEADLINE,
  AGORA_IMPACT_EYEBROW,
  AGORA_IMPACT_INTRO,
  AGORA_IMPACT_METRICS,
  AGORA_METRICS_DISCLAIMER,
  AGORA_EXECUTIVE_REVIEW_CONTACT_PATH,
  AGORA_PARTNER_CONTACT_PATH,
  AGORA_PARTNER_PHONE_DISPLAY,
  AGORA_PARTNER_PHONE_TEL,
  AGORA_PARTNER_WHATSAPP_URL,
  AGORA_STEWARD_PORTRAIT,
  AGORA_TAGLINE,
  AGORA_YEAR_ONE_THEME,
} from "@/data/faith-agora";
import { PUBLIC_NAME } from "@/data/person-identity";
import { cn } from "@/lib/utils";
import "@/styles/agora-faith-blue.css";

export type AgoraFaithVariant = "platform" | "agora-blue";

const linkClassName =
  "font-medium text-[var(--ploy-text-primary)] underline decoration-[var(--ploy-border-primary)] underline-offset-4 transition-colors agora-link-accent hover:decoration-[var(--ploy-accent-primary)]";

export function AgoraFaithPage({ variant = "platform" }: { variant?: AgoraFaithVariant }) {
  const isBlue = variant === "agora-blue";

  return (
    <PageShell>
      <div {...(isBlue ? { "data-agora-theme": "blue" } : {})}>
        <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)]">
          <div className="mx-auto grid max-w-[var(--ploy-canvas-wide)] lg:grid-cols-[1.05fr_0.95fr]">
            <div
              className={cn(
                "flex flex-col justify-center px-6 py-14 md:px-10 md:py-20 lg:px-14 lg:py-24 xl:px-20",
                isBlue && "agora-hero-copy",
              )}
            >
              <Reveal className="max-w-2xl space-y-6">
                <p className="ploy-eyebrow">Faith · AGORA</p>
                <Heading as="h1" size="display" className="ploy-text-balance">
                  {AGORA_HEADLINE}
                </Heading>
                <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)] md:text-xl">
                  {PUBLIC_NAME} founded and stewards{" "}
                  <strong className="font-medium text-[var(--ploy-text-primary)]">AGORA</strong> as a
                  kingdom-centred movement powered by{" "}
                  <a href="/faith/edencentre" className={linkClassName}>
                    Eden Centre
                  </a>
                  . The work exists to awaken, equip, and deploy marketplace leaders whose influence
                  reaches institutions and systems across Africa.
                </p>
                <p className="text-base leading-relaxed text-[var(--ploy-text-secondary)]">
                  {AGORA_TAGLINE}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button variant="primary" showArrow href={AGORA_EXTERNAL_SITE}>
                    Visit theagoraproject.org
                  </Button>
                  <a
                    href={AGORA_PARTNER_CONTACT_PATH}
                    className={cn(
                      "inline-flex items-center gap-2 text-sm font-semibold text-[var(--ploy-text-primary)] underline decoration-[var(--ploy-border-primary)] underline-offset-4 transition-colors agora-link-accent hover:decoration-[var(--ploy-accent-primary)]",
                    )}
                  >
                    Partner with AGORA
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal
              delay={0.12}
              className="relative min-h-[28rem] overflow-hidden border-t border-[var(--ploy-border-primary)] bg-[var(--ploy-background-secondary)] lg:min-h-[32rem] lg:border-l lg:border-t-0"
            >
              <OptimizedImage
                src={AGORA_STEWARD_PORTRAIT}
                alt={`${PUBLIC_NAME}, founder and steward of AGORA`}
                priority
                width={960}
                height={1200}
                className="absolute inset-0 size-full object-cover object-[center_15%]"
              />
              <div
                className={cn(
                  "absolute right-0 top-0 h-24 w-3 bg-[var(--ploy-accent-primary)]",
                  isBlue && "agora-hero-portrait-accent",
                )}
                aria-hidden
              />
            </Reveal>
          </div>
        </section>

        <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-neutral-inverse)] px-6 py-16 text-[var(--ploy-text-inverse)] md:px-10 md:py-24 lg:px-14 xl:px-20">
          <ImpactAtAGlanceBand />
        </section>

        <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-secondary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
          <CapstoneImpactSection />
        </section>

        <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
          <div className="mx-auto max-w-[var(--ploy-canvas-main)] space-y-10">
            <Reveal className="max-w-3xl space-y-4">
              <p className="ploy-eyebrow">What AGORA is</p>
              <Heading as="h2" size="section">
                Formation that builds beyond the individual
              </Heading>
              <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)]">
                AGORA gathers Christian marketplace leaders who carry the Gospel into business,
                government, education, media, and every sphere where societies are shaped. Under Dr.
                Akinpelu&apos;s stewardship, the work is deliberately institutional: formation,
                credible leadership, and measurable impact, not inspiration alone.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-secondary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
          <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
            <Reveal className="mb-14 max-w-2xl space-y-3">
              <p className="ploy-eyebrow">How it works</p>
              <Heading as="h2" size="section">
                Three expressions
              </Heading>
              <p className="text-[var(--ploy-text-secondary)]">
                Convene · Form · Fund. Each expression serves a distinct role in the kingdom ecosystem
                AGORA is building across Africa.
              </p>
            </Reveal>

            <Reveal stagger className="grid gap-6 lg:grid-cols-3">
              {AGORA_CORE_EXPRESSIONS.map((item) => (
                <RevealItem key={item.title}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="agora-card group flex h-full flex-col border border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] p-8 transition-colors hover:border-[var(--ploy-border-accent)]"
                  >
                    <Heading
                      as="h3"
                      size="card"
                      className="transition-colors group-hover:text-[var(--ploy-accent-primary)]"
                    >
                      {item.title}
                    </Heading>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ploy-text-secondary)]">
                      {item.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ploy-text-primary)]">
                      Learn more
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </RevealItem>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="bg-[var(--ploy-background-primary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
          <Reveal className="mx-auto flex max-w-[var(--ploy-canvas-main)] flex-col gap-10 border border-[var(--ploy-border-primary)] p-10 md:flex-row md:items-start md:justify-between md:gap-14 md:p-14">
            <div className="max-w-xl space-y-3">
              <p className="ploy-eyebrow">Reach AGORA</p>
              <Heading as="h2" size="section">
                Partner with the mission
              </Heading>
              <p className="text-[var(--ploy-text-secondary)]">
                Summit, fellowship, and capital are on theagoraproject.org. To partner or ask for
                executive review, use our contact form. The AGORA team reviews each submission.
              </p>
            </div>

            <div className="flex w-full max-w-md flex-col gap-6 md:shrink-0">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="primary" showArrow href={AGORA_EXTERNAL_SITE} className="sm:flex-1">
                  Visit theagoraproject.org
                </Button>
                <Button variant="secondary" href={AGORA_PARTNER_CONTACT_PATH} className="sm:flex-1">
                  Email the AGORA team
                </Button>
              </div>

              <div className="space-y-1 border-t border-[var(--ploy-border-primary)] pt-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ploy-text-secondary)]">
                  Partnership desk
                </p>
                <p className="text-sm text-[var(--ploy-text-secondary)]">
                  <a href={`tel:${AGORA_PARTNER_PHONE_TEL}`} className={linkClassName}>
                    {AGORA_PARTNER_PHONE_DISPLAY}
                  </a>
                  <span className="text-[var(--ploy-text-tertiary)]"> · </span>
                  <a
                    href={AGORA_PARTNER_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClassName}
                  >
                    WhatsApp
                  </a>
                </p>
              </div>

              <div className="space-y-3 border-t border-[var(--ploy-border-primary)] pt-6">
                <p className="text-sm leading-relaxed text-[var(--ploy-text-secondary)]">
                  For proposals that need leadership review, submit a brief note. The AGORA team
                  reviews each submission.
                </p>
                <Button
                  variant="secondary"
                  href={AGORA_EXECUTIVE_REVIEW_CONTACT_PATH}
                  className="w-full sm:w-auto"
                >
                  Request executive review
                </Button>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
    </PageShell>
  );
}

function ImpactAtAGlanceBand() {
  return (
    <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
      <Reveal className="mb-12 max-w-3xl space-y-3">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--ploy-text-inverse)]/60">
          {AGORA_IMPACT_EYEBROW}
        </p>
        <Heading as="h2" size="section" tone="inverse" className="ploy-text-balance">
          {AGORA_YEAR_ONE_THEME}
        </Heading>
        <p className="leading-relaxed text-[var(--ploy-text-inverse)]/75">{AGORA_IMPACT_INTRO}</p>
      </Reveal>

      <Reveal stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {AGORA_IMPACT_METRICS.map((metric) => (
          <RevealItem
            key={metric.label}
            className="border-t border-[var(--ploy-text-inverse)]/25 pt-6"
          >
            <p className="font-serif text-4xl tracking-tight text-[var(--ploy-accent-primary)] md:text-5xl">
              {metric.value}
            </p>
            <p className="mt-2 text-sm font-medium text-[var(--ploy-text-inverse)]">{metric.label}</p>
            <p className="mt-1 text-xs text-[var(--ploy-text-inverse)]/55">{metric.sub}</p>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-12 max-w-3xl text-xs leading-relaxed text-[var(--ploy-text-inverse)]/50">
          {AGORA_METRICS_DISCLAIMER}
        </p>
      </Reveal>
    </div>
  );
}

function CapstoneImpactSection() {
  const fellowshipHref = AGORA_CORE_EXPRESSIONS.find((item) => item.title === "AGORA Fellowship")!.href;

  return (
    <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
      <Reveal className="mb-12 max-w-3xl space-y-4">
        <p className="ploy-eyebrow">Capstone impact</p>
        <Heading as="h2" size="section" className="ploy-text-balance">
          {AGORA_CAPSTONE_HEADLINE}
        </Heading>
        <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)]">{AGORA_CAPSTONE_INTRO}</p>
      </Reveal>

      <Reveal stagger className="grid gap-6 md:grid-cols-2">
        {AGORA_CAPSTONE_SECTORS.map((sector) => (
          <RevealItem
            key={sector.field}
            className="border border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] p-6 md:p-8"
          >
            <p className="text-sm font-semibold text-[var(--ploy-text-primary)]">{sector.field}</p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ploy-text-secondary)]">
              {sector.direction}
            </p>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal delay={0.08} className="mt-10">
        <a
          href={fellowshipHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ploy-text-primary)] underline decoration-[var(--ploy-border-primary)] underline-offset-4 transition-colors hover:decoration-[var(--ploy-accent-primary)]"
        >
          Explore the Fellowship on theagoraproject.org
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </Reveal>
    </div>
  );
}