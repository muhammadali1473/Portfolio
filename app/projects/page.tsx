import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import {
  CloudBackdrop,
  PageCard,
  AvailablePill,
  ContactCTA,
  MiniFooter,
} from "@/components/portfolio/parts";
import { WorkGrid } from "@/components/portfolio/WorkGrid";

export const metadata: Metadata = {
  title: "All Work",
  description:
    "Every project by Muhammad Ali — AI agents, MCP servers, full-stack web applications, client sites, and iOS apps.",
  alternates: { canonical: "/projects" },
};

/**
 * Full work listing in the redesigned style: cloudy backdrop + floating page
 * card, a filterable grid of every project. The global header/footer are
 * suppressed on `/projects` (see Navigation/Footer), so this owns its chrome.
 */
export default function ProjectsPage() {
  return (
    <div className="font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <PageCard>
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 pb-8 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft size={15} /> Back
            </Link>
            <AvailablePill className="hidden sm:inline-flex" />
          </div>

          {/* Heading + grid */}
          <section className="relative pb-8">
            <h1 className="flex items-start gap-2 text-[clamp(32px,5.2vw,68px)] font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink">
              All Work
              <span aria-hidden className="mt-[0.1em] font-script text-[0.5em] normal-case leading-none text-neutral-500">
                {PROJECTS.length}
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-600">
              AI agents, MCP servers, web apps, client sites and iOS apps,
              everything shipped so far.
            </p>
            <div className="mt-10">
              <WorkGrid projects={PROJECTS} />
            </div>
          </section>

          <ContactCTA />
          <MiniFooter />
        </PageCard>
      </div>
    </div>
  );
}
