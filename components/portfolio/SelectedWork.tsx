"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/lib/constants";
import { Reveal, EASE } from "@/components/portfolio/motion";
import { SectionTitle } from "@/components/portfolio/parts";
import { WorkCard } from "@/components/portfolio/WorkCard";

/**
 * Homepage "Selected work": six cards, not all of them. Projects with a real
 * screenshot lead (live client sites first); the rest are one click away on
 * /projects. A long unbroken grid buried everything below it.
 */

const FILTERS = ["All", "Client", "Open Source", "iOS App"] as const;
type Filter = (typeof FILTERS)[number];
const LIMIT = 6;

// Stable sort: projects with a real image (or pinned) first, original order otherwise.
const PINNED = new Set(["lead-scraper"]);
const leads = (p: { id: string; image?: string }) => Boolean(p.image) || PINNED.has(p.id);
const ORDERED = [...FEATURED_PROJECTS].sort((a, b) => Number(leads(b)) - Number(leads(a)));

export function SelectedWork() {
  const [active, setActive] = useState<Filter>("All");

  const filtered = useMemo(
    () => (active === "All" ? ORDERED : ORDERED.filter((p) => p.category === active)),
    [active],
  );
  const shown = filtered.slice(0, LIMIT);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <Reveal>
        <SectionTitle count={FEATURED_PROJECTS.length}>Selected Work</SectionTitle>
      </Reveal>

      {/* Filters + view all */}
      <div className="relative mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-300">
        <div className="flex flex-wrap items-center gap-x-7">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={`relative pb-4 pt-3 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
                active === f ? "text-ink" : "text-neutral-500 hover:text-ink"
              }`}
            >
              {f}
              {active === f && (
                <motion.span
                  layoutId="work-tab"
                  className="absolute -bottom-px left-0 h-px w-full bg-ink"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </button>
          ))}
        </div>
        <Link
          href="/projects"
          className="group -mt-3 mb-1 inline-flex min-h-[44px] items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink"
        >
          View all work
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      <motion.div layout className="relative mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 3) * 0.08 }}
            >
              <WorkCard
                project={p}
                index={i}
                href={p.demoUrl || `/projects/${p.id}`}
                external={Boolean(p.demoUrl)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length > LIMIT && (
        <div className="mt-14 flex justify-center">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 border border-ink px-8 py-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper-2"
          >
            See all {filtered.length} projects
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      )}
    </section>
  );
}
