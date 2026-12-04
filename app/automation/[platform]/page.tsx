import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import {
  CloudBackdrop,
  PageCard,
  AvailablePill,
  DarkButton,
  MiniFooter,
} from "@/components/portfolio/parts";
import { PlatformWorkflow } from "@/components/portfolio/PlatformWorkflow";
import {
  PLATFORMS,
  PLATFORM_HELP,
} from "@/components/portfolio/social-automation-data";

type Props = { params: Promise<{ platform: string }> };

export function generateStaticParams() {
  return PLATFORM_HELP.map((p) => ({ platform: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { platform } = await params;
  const help = PLATFORM_HELP.find((p) => p.slug === platform);
  if (!help) return {};
  return {
    title: `${help.name} Automation`,
    description: `${help.tagline} See how Claude, an MCP server and ${help.name} work together to find buyers and capture leads.`,
    alternates: { canonical: `/automation/${help.slug}` },
  };
}

/**
 * /automation/[platform]: one page per network. The stage at the top shows the
 * actual workflow (Claude → MCP server → the network → leads), with a scene
 * that is different for each platform.
 */
export default async function PlatformPage({ params }: Props) {
  const { platform } = await params;
  const help = PLATFORM_HELP.find((p) => p.slug === platform);
  const plat = PLATFORMS.find((p) => p.slug === platform);
  if (!help || !plat) notFound();

  const others = PLATFORMS.filter((p) => p.slug !== platform);

  return (
    <div className="font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <PageCard>
          <div className="flex items-center justify-between gap-4 pb-8 pt-2">
            <Link
              href="/automation"
              className="inline-flex items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft size={15} /> All channels
            </Link>
            <AvailablePill className="hidden sm:inline-flex" />
          </div>

          <header>
            <h1 className="text-[clamp(32px,5.2vw,68px)] font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink">
              <span className="font-script text-[1.2em] normal-case text-neutral-500">/</span>
              {help.name}
              <span className="block font-script text-[0.9em] normal-case leading-tight text-neutral-600">
                automation
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-neutral-600">
              {help.tagline} Claude calls the MCP server, the server does the work on{" "}
              {help.name}, and every warm reply lands in your leads.
            </p>
          </header>

          <div className="mt-8">
            <PlatformWorkflow slug={plat.slug} />
          </div>

          <section className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                What it does
              </h2>
              <ul className="mt-5 space-y-3">
                {help.does.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-[15px] text-neutral-700">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-paper-2">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                How it grows you
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-neutral-700">{help.growth}</p>
            </div>
          </section>

          <section className="mt-14 border-t border-neutral-300 pt-8">
            <h2 className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">
              Other channels
            </h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  href={`/automation/${o.slug}`}
                  aria-label={`${o.name} automation workflow`}
                  title={o.name}
                  className="group relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_8px_18px_rgba(0,0,0,0.2)] ring-1 ring-black/10 transition-transform hover:-translate-y-1"
                  style={{ background: o.bg }}
                >
                  <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/45 via-white/5 to-transparent" />
                  <svg viewBox="0 0 24 24" className="relative h-6 w-6" fill="#fff" aria-hidden>
                    <path d={o.icon.path} />
                  </svg>
                </Link>
              ))}
            </div>
          </section>

          <section className="flex flex-col items-center py-20 text-center">
            <h2 className="max-w-[18ch] text-balance text-[clamp(30px,4.4vw,56px)] font-light uppercase leading-[1.08] text-ink">
              Want this running for your brand?
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-600">
              I&apos;ll set up the hub, connect your {help.name} account and tune the
              voice and pacing to your audience. After that it runs every day.
            </p>
            <DarkButton href="/contact" className="mt-8 px-10 py-5">
              Start a conversation
            </DarkButton>
          </section>

          <MiniFooter />
        </PageCard>
      </div>
    </div>
  );
}
