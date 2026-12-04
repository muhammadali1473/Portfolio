"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLIENT_DELIVERABLES, EXPERIENCE_CAPABILITIES } from "@/lib/constants";
import { ProjectThumb } from "@/components/shared/ProjectThumb";
import { EASE } from "@/components/portfolio/motion";

/**
 * Dark "/EXPERIENCE" block listing real shipped client work. Hovering a row
 * fades in that project's screenshot (or bespoke mockup) at a fixed spot and
 * dims the other rows — only colour/opacity change, nothing tracks the cursor.
 */
const ROWS = [...CLIENT_DELIVERABLES].sort(
  (a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image)),
);

export function ExperienceClients() {
  const [hovered, setHovered] = useState<string | null>(null);
  const activeRow = ROWS.find((r) => r.id === hovered);

  return (
    <section id="experience" className="relative overflow-hidden bg-ink text-paper-2">
      {/* faint brush streak, as on the banner */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-[40%] right-[-12%] h-[200%] w-[60%] rotate-[18deg] bg-brush opacity-[0.05]"
      />
      <div className="relative mx-auto max-w-[1220px] px-4 py-20 sm:px-6 sm:py-28">
        <div className="relative flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[clamp(30px,4.4vw,58px)] font-light uppercase leading-[1.1] tracking-[-0.01em] text-paper-2">
            <span className="font-script text-[1.2em] normal-case text-[#a79e8f]">/</span>
            Experience
          </h2>
          <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a79e8f]">
            4+ years shipping
          </span>
        </div>

        {/* Capability strip */}
        <div className="relative mt-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a79e8f]">
            What I deliver
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {EXPERIENCE_CAPABILITIES.map((cap, i) => (
              <motion.span
                key={cap}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}
                className="border border-[#efe9dc33] px-3.5 py-1.5 text-[12px] font-normal tracking-wide text-[#d9d0c0] transition-colors hover:border-brush hover:text-paper-2"
              >
                {cap}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Fixed preview: fades in on hover, does not follow the cursor. */}
        <div className="pointer-events-none absolute right-6 top-1/2 z-20 hidden w-72 -translate-y-1/2 lg:block">
          <AnimatePresence mode="wait">
            {activeRow && (
              <motion.div
                key={activeRow.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="overflow-hidden shadow-2xl ring-1 ring-white/10"
              >
                <ProjectThumb
                  slug={activeRow.thumb}
                  title={activeRow.title}
                  image={activeRow.image}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative mt-10 border-t border-[#efe9dc26]">
          {ROWS.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, ease: EASE, delay: i * 0.05 }}
              onMouseEnter={() => setHovered(r.id)}
              onMouseLeave={() => setHovered(null)}
              className="border-b border-[#efe9dc26]"
            >
              <Link
                href={`/projects/${r.id}`}
                className="group grid grid-cols-[1fr_auto] items-center gap-4 py-7 transition-[opacity,padding] duration-500 hover:pl-4"
                style={{ opacity: hovered && hovered !== r.id ? 0.4 : 1 }}
              >
                <div>
                  <h3 className="text-xl font-light tracking-[-0.01em] text-paper-2 sm:text-[28px]">
                    {r.client?.split("(")[0].trim() || r.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#a79e8f]">{r.title}</p>
                </div>
                <div className="flex items-center gap-3 text-right">
                  <span className="hidden text-[11px] uppercase tracking-[0.18em] text-[#a79e8f] sm:inline">
                    {r.outcome.replace(/^Live at /, "")}
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-[#a79e8f] transition-colors group-hover:text-paper-2"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
