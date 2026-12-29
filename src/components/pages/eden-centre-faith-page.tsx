"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { Reveal, RevealItem } from "@/components/ui/reveal";
import {
  EDEN_AGORA_LINK,
  EDEN_EVENTS_URL,
  EDEN_EXPRESSIONS,
  EDEN_EXTERNAL_SITE,
  EDEN_FORMATION_PILLARS,
  EDEN_GET_IN_TOUCH_URL,
  EDEN_HEADLINE,
  EDEN_KINGDOM_CATALYST_YOUTUBE,
  EDEN_LEADER_PORTRAIT,
  EDEN_MISSION_BODY,
  EDEN_MISSION_THEME,
  EDEN_ONLINE_CHURCH_URL,
  EDEN_SERMONS_URL,
  EDEN_TAGLINE,
  EDEN_WELCOME_LINE,
  KINGDOM_CATALYST_SUMMARY,
} from "@/data/faith-eden-centre";
import { PUBLIC_NAME } from "@/data/person-identity";

const linkClassName =
  "font-medium text-[var(--ploy-text-primary)] underline decoration-[var(--ploy-border-primary)] underline-offset-4 transition-colors hover:decoration-[var(--ploy-accent-primary)]";

export function EdenCentreFaithPage() {
  return (
    <PageShell>
      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)]">
        <div className="mx-auto grid max-w-[var(--ploy-canvas-wide)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center px-6 py-14 md:px-10 md:py-20 lg:px-14 lg:py-24 xl:px-20">
            <Reveal className="max-w-2xl space-y-6">
              <p className="ploy-kicker">Faith · Eden Centre</p>
              <Heading as="h1" size="display" className="ploy-text-balance">
                {EDEN_HEADLINE}
              </Heading>
              <p className="text-lg font-medium text-[var(--ploy-text-primary)] md:text-xl">
                {EDEN_TAGLINE}
              </p>
              <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)] md:text-xl">
                {EDEN_WELCOME_LINE}
              </p>
              <p className="text-base leading-relaxed text-[var(--ploy-text-secondary)]">
                Under {PUBLIC_NAME}&apos;s leadership, Eden is the spiritual home that powers{" "}
                <a href={EDEN_AGORA_LINK} className={linkClassName}>
                  AGORA
                </a>
                : discovering, developing, and deploying kingdom ambassadors across Africa.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button variant="primary" showArrow href={EDEN_EXTERNAL_SITE}>
                  Visit edencentreng.org
                </Button>
                <a
                  href={EDEN_GET_IN_TOUCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ploy-text-primary)] underline decoration-[var(--ploy-border-primary)] underline-offset-4 transition-colors hover:decoration-[var(--ploy-accent-primary)]"
                >
                  Connect with Eden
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
              src={EDEN_LEADER_PORTRAIT}
              alt={`${PUBLIC_NAME}, host of The Kingdom Catalyst and leader of Eden Centre`}
              priority
              width={960}
              height={1200}
              className="absolute inset-0 size-full object-cover object-[center_20%]"
            />
            <div
              className="absolute right-0 top-0 h-24 w-3 bg-[var(--ploy-accent-primary)]"
              aria-hidden
            />
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-neutral-inverse)] px-6 py-16 text-[var(--ploy-text-inverse)] md:px-10 md:py-24 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
          <Reveal className="mb-12 max-w-2xl space-y-3">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-[var(--ploy-text-inverse)]/60">
              Our mandate
            </p>
            <Heading as="h2" size="section" tone="inverse" className="ploy-text-balance capitalize">
              {EDEN_MISSION_THEME}
            </Heading>
            <p className="leading-relaxed text-[var(--ploy-text-inverse)]/75">{EDEN_MISSION_BODY}</p>
          </Reveal>

          <Reveal stagger className="grid gap-8 md:grid-cols-3">
            {EDEN_FORMATION_PILLARS.map((pillar) => (
              <RevealItem
                key={pillar.title}
                className="border-t border-[var(--ploy-text-inverse)]/25 pt-6"
              >
                <Heading as="h3" size="card" tone="inverse">
                  {pillar.title}
                </Heading>
                <p className="mt-3 text-sm leading-relaxed text-[var(--ploy-text-inverse)]/70">
                  {pillar.summary}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-secondary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto max-w-[var(--ploy-canvas-main)]">
          <Reveal className="mb-14 max-w-2xl space-y-3">
            <p className="ploy-kicker">Life at Eden</p>
            <Heading as="h2" size="section">Ministries and programmes</Heading>
            <p className="text-[var(--ploy-text-secondary)]">
              Eden gathers worship, discipleship, family, and marketplace formation in one kingdom
              ecosystem. Explore pathways on the Eden Centre website.
            </p>
          </Reveal>

          <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {EDEN_EXPRESSIONS.map((item) => (
              <RevealItem key={item.title}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] p-8 transition-colors hover:border-[var(--ploy-border-accent)]"
                >
                  <Heading
                    as="h3"
                    size="card"
                    className="group-hover:text-[var(--ploy-accent-primary)]"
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

      <section className="border-b border-[var(--ploy-border-primary)] bg-[var(--ploy-background-primary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
        <div className="mx-auto grid max-w-[var(--ploy-canvas-main)] gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal className="space-y-4">
            <p className="ploy-kicker">The Kingdom Catalyst</p>
            <Heading as="h2" size="section">From church rooms to boardrooms</Heading>
            <p className="text-lg leading-relaxed text-[var(--ploy-text-secondary)]">
              {KINGDOM_CATALYST_SUMMARY}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button variant="primary" showArrow href={EDEN_KINGDOM_CATALYST_YOUTUBE}>
              Subscribe on YouTube
            </Button>
            <Button variant="secondary" href={EDEN_SERMONS_URL}>
              Watch sermons
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--ploy-background-primary)] px-6 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20">
        <Reveal className="mx-auto flex max-w-[var(--ploy-canvas-main)] flex-col gap-10 border border-[var(--ploy-border-primary)] p-10 md:flex-row md:items-start md:justify-between md:gap-14 md:p-14">
          <div className="max-w-xl space-y-3">
            <p className="ploy-kicker">Go deeper</p>
            <Heading as="h2" size="section">Join the Eden family</Heading>
            <p className="text-[var(--ploy-text-secondary)]">
              Services, events, giving, and pastoral care live on edencentreng.org. Marketplace
              leaders can also explore{" "}
              <a href={EDEN_AGORA_LINK} className={linkClassName}>
                AGORA
              </a>
              , the movement Eden powers for continental impact.
            </p>
          </div>

          <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row md:flex-col">
            <Button variant="primary" showArrow href={EDEN_ONLINE_CHURCH_URL} className="sm:flex-1">
              Watch online
            </Button>
            <Button variant="secondary" href={EDEN_EVENTS_URL} className="sm:flex-1">
              See events
            </Button>
            <Button variant="secondary" href={EDEN_GET_IN_TOUCH_URL} className="sm:flex-1">
              Get in touch
            </Button>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}