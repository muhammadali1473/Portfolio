"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/portfolio/motion";
import { AutomationDiagram } from "@/components/portfolio/AutomationDiagram";

/**
 * Homepage showcase for the Social Media Automation (MCP) pitch. The animated
 * diagram is shared with the /automation detail page; each platform icon links
 * to its "how it helps" section there, and a CTA opens the full page.
 */
export function SocialAutomationSection() {
  return (
    <section id="automation" className="py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative"
      >
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-[clamp(30px,4.4vw,58px)] font-light uppercase leading-[1.1] tracking-[-0.01em] text-ink">
            <span className="font-script text-[1.2em] normal-case text-neutral-500">/</span>
            Automation
          </h2>
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-600">
            One cloud · six channels
          </span>
        </div>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-neutral-600">
          A single Claude-driven MCP hub that runs LinkedIn, Instagram, Facebook,
          TikTok, X and Reddit — comments, DMs, posts and lead capture, flowing
          out from one place.
        </p>

        {/* animated stage — icons link through to the detail page */}
        <div className="relative mt-8">
          <AutomationDiagram iconHrefBase="/automation#" />
        </div>

        {/* CTA + tech chips */}
        <div className="relative mt-8 flex flex-col items-center gap-5">
          <Link
            href="/automation"
            className="group inline-flex items-center gap-3 bg-ink px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-paper-2 transition-[padding,background-color] duration-500 hover:bg-black hover:px-10"
          >
            See how the automation works
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
          <div className="flex flex-wrap justify-center gap-2">
            {["Claude", "MCP Protocol", "Python", "Unipile"].map((t) => (
              <span
                key={t}
                className="border border-neutral-300 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-600"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
