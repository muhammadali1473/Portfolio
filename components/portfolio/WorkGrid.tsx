"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/constants";
import { EASE } from "@/components/portfolio/motion";
import { WorkCard } from "@/components/portfolio/WorkCard";

/**
 * Filterable grid for the full /projects page. Same card and same tab style as
 * the homepage Selected Work, so the two never look like different sites.
 */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const filters = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...cats];
  }, [projects]);

  const [active, setActive] = useState("All");
  const shown = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-7 border-b border-neutral-300">
        {filters.map((f) => (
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
                layoutId="workgrid-tab"
                className="absolute -bottom-px left-0 h-px w-full bg-ink"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: EASE, delay: (i % 3) * 0.05 }}
            >
              <WorkCard project={p} index={i} href={`/projects/${p.id}`} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
