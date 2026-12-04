"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "@/lib/constants";
import { ProjectThumb } from "@/components/shared/ProjectThumb";
import { Reveal, EASE } from "@/components/portfolio/motion";

/**
 * "Selected work" grid with category filter tabs. Each card shows the project's
 * real screenshot where one exists, and otherwise the bespoke branded mockup
 * from ProjectThumb (MCP network view, chat window, RAG document, CRM board…).
 */

const FILTERS = ["All", "Client", "Open Source", "iOS App"] as const;
type Filter = (typeof FILTERS)[number];

export function SelectedWork() {
  const [active, setActive] = useState<Filter>("All");

  const projects = useMemo(
    () =>
      active === "All"
        ? FEATURED_PROJECTS
        : FEATURED_PROJECTS.filter((p) => p.category === active),
    [active],
  );

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <Reveal>
        <h2 className="text-[clamp(30px,4.4vw,58px)] font-light uppercase leading-[1.1] tracking-[-0.01em] text-ink">
          <span className="font-script text-[1.2em] normal-case text-neutral-500">/</span>
          Selected Work
        </h2>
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
              className={`relative pb-4 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors ${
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
          className="group mb-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ink"
        >
          View All Work
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>

      {/* Grid */}
      <motion.div layout className="relative mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: EASE, delay: (i % 2) * 0.08 }}
            >
              <CardLink
                href={p.demoUrl || `/projects/${p.id}`}
                external={Boolean(p.demoUrl)}
              >
                <div className="relative overflow-hidden bg-neutral-200 shadow-[0_24px_40px_-28px_rgba(37,34,31,0.55)]">
                  <div className="origin-center transition-transform duration-700 ease-out group-hover:scale-[1.04] [&>div]:rounded-none [&>div]:border-0">
                    <ProjectThumb slug={p.thumb} title={p.title} image={p.image} />
                  </div>
                  <span className="absolute right-4 top-4 z-10 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-ink text-paper-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-neutral-300 pb-4 transition-[padding] duration-500 group-hover:pl-3">
                  <h3 className="text-[clamp(20px,2.2vw,28px)] font-light tracking-[-0.01em] text-ink">
                    {p.title}
                  </h3>
                  <span className="shrink-0 text-[10.5px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                    {p.category}
                    {p.tech[0] ? ` · ${p.tech[0]}` : ""}
                  </span>
                </div>
              </CardLink>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

/**
 * A project card links straight to the live site when one exists (opens in a
 * new tab — "go see it live"), and otherwise to the in-site detail page. The
 * Experience section is where every item opens its full write-up instead.
 */
function CardLink({
  href,
  external,
  children,
}: {
  href: string;
  external: boolean;
  children: React.ReactNode;
}) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
      {children}
    </a>
  ) : (
    <Link href={href} className="group block">
      {children}
    </Link>
  );
}
