"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/constants";
import { ProjectThumb } from "@/components/shared/ProjectThumb";

/**
 * One project card, used by the homepage Selected Work and the /projects grid
 * so both read the same. The thumbnails come from very different sources (live
 * site screenshots, dark product graphics, light mock-ups), so they are muted
 * to a shared tone and only reveal full colour on hover. On touch screens,
 * where there is no hover, they stay in colour.
 */

/** "AI Chatbot — Groq + LangChain" → "AI Chatbot" (keeps card titles on one line). */
export function shortTitle(title: string) {
  return title.split(/\s[—–-]\s/)[0].trim();
}

const ROMAN = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii"];

export function WorkCard({
  project: p,
  index,
  href,
  external = false,
}: {
  project: Project;
  index: number;
  href: string;
  external?: boolean;
}) {
  const body = (
    <>
      <div className="relative overflow-hidden bg-neutral-200 shadow-[0_24px_40px_-28px_rgba(37,34,31,0.55)]">
        <div
          className="origin-center grayscale-[0.15] contrast-[0.98] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:grayscale-0 [@media(hover:none)]:grayscale-0 [&>div]:rounded-none [&>div]:border-0"
        >
          <ProjectThumb slug={p.thumb} title={p.title} image={p.image} />
        </div>
        <span className="absolute right-4 top-4 z-10 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-ink text-paper-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={17} />
        </span>
      </div>

      <div className="mt-5 flex items-baseline gap-3 border-b border-neutral-300 pb-4 transition-[padding] duration-500 group-hover:pl-2">
        <span className="w-7 shrink-0 font-script text-[24px] leading-none text-neutral-500">
          {ROMAN[index + 1] ?? index + 1}
        </span>
        <h3 className="min-w-0 flex-1 text-[clamp(18px,1.9vw,24px)] font-light leading-tight tracking-[-0.01em] text-ink">
          {shortTitle(p.title)}
        </h3>
      </div>
      <p className="mt-2.5 pl-10 text-xs sm:text-[10.5px] font-medium uppercase tracking-[0.2em] text-neutral-500">
        {p.category}
        {p.tech[0] ? ` · ${p.tech[0]}` : ""}
      </p>
    </>
  );

  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="group block">
      {body}
    </a>
  ) : (
    <Link href={href} className="group block">
      {body}
    </Link>
  );
}
