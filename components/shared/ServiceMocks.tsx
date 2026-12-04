"use client";

import { useEffect, useRef, useState } from "react";
import { Check, MousePointer2, Search, Sparkles } from "lucide-react";

const W = 600;
const H = 338;

/**
 * Lays a mock out at a fixed 600 x 338 and scales it to whatever box it is in,
 * so the small card on the homepage and the large preview on a project page
 * show the same composition instead of a tiny one floating in empty space.
 */
function Scaled({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    setScale(el.clientWidth / W);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div
        className="relative origin-top-left"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Hand-built "screenshots" for the three service projects (Claude Design
 * websites, SEO, AEO). Same idea as the other mocks in ProjectThumb: a small
 * product-looking scene that fills a 16:9 card. No figures are shown, only
 * direction of travel, so nothing here reads as a claimed result.
 */

type MockProps = { title: string };

/* ── Claude Design → Next.js ─────────────────────────────────────────────── */
export function ClaudeDesignMock({ title }: MockProps) {
  return (
    <Scaled>
      <ClaudeDesignMockInner title={title} />
    </Scaled>
  );
}

function ClaudeDesignMockInner({ title }: MockProps) {
  return (
    <div className="absolute inset-0 bg-[#f1ebe0]">
      <div className="relative z-10 grid h-full grid-cols-[34%_1fr] gap-3 p-5">
        {/* prompt panel */}
        <div className="flex flex-col rounded-xl border border-[#d9cfbd] bg-[#fbf8f1] p-3 shadow-sm">
          <div className="flex items-center gap-1.5 font-semibold text-[#3b342b] text-[11px]">
            <Sparkles size={12} className="text-[#d97757]" />
            Claude Design
          </div>
          <div className="mt-2 space-y-1.5">
            <div className="rounded-lg bg-[#efe7d8] px-2 py-1.5 leading-snug text-[#5b544a] text-[10px]">
              A calm, premium site for a Dubai property developer.
            </div>
            <div className="ml-3 rounded-lg bg-[#d97757] px-2 py-1.5 leading-snug text-white text-[10px]">
              Here are three layouts. Which one feels right?
            </div>
          </div>
          <div className="mt-auto flex gap-1.5 pt-2">
            {["#d97757", "#25221f", "#b8a68f"].map((c) => (
              <span key={c} className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10" style={{ background: c }} />
            ))}
          </div>
        </div>

        {/* canvas with a page wireframe */}
        <div className="relative overflow-hidden rounded-xl border border-[#d9cfbd] bg-white shadow-sm">
          <div className="flex items-center gap-1 border-b border-[#eee6d6] px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e0d6c3]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#e0d6c3]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#e0d6c3]" />
            <span className="ml-2 h-2 w-16 rounded bg-[#efe7d8]" />
          </div>
          <div className="p-3">
            <div className="rounded-lg bg-gradient-to-br from-[#25221f] to-[#5b4a36] p-2.5 h-20">
              <div className="h-1.5 w-12 rounded bg-white/70" />
              <div className="mt-1.5 h-1 w-20 rounded bg-white/35" />
              <div className="mt-2.5 h-3 w-9 rounded-sm bg-[#d97757]" />
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-md border border-[#eee6d6] p-1.5">
                  <div className="rounded bg-[#efe7d8] h-8" />
                  <div className="mt-1 h-1 w-8 rounded bg-[#d9cfbd]" />
                </div>
              ))}
            </div>
          </div>
          <MousePointer2 size={16} className="absolute bottom-6 right-10 fill-[#25221f] text-[#25221f]" />
          <span className="absolute bottom-3 right-3 rounded-full bg-[#25221f] px-2 py-0.5 font-medium text-white text-[9px]">
            → Next.js
          </span>
        </div>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}

/* ── SEO: search results + rising chart ──────────────────────────────────── */
export function SeoMock({ title }: MockProps) {
  return (
    <Scaled>
      <SeoMockInner title={title} />
    </Scaled>
  );
}

function SeoMockInner({ title }: MockProps) {
  return (
    <div className="absolute inset-0 bg-[#f6f7f9]">
      <div className="relative z-10 flex h-full flex-col gap-2.5 p-5">
        <div className="flex items-center gap-2 rounded-full border border-[#dfe3ea] bg-white px-3 py-1.5 shadow-sm">
          <Search size={12} className="text-[#6b7280]" />
          <span className="text-[#374151] text-[11px]">off plan villas in dubai</span>
        </div>

        <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-3">
          {/* results */}
          <div className="space-y-2 overflow-hidden rounded-xl border border-[#e5e7eb] bg-white p-3 shadow-sm">
            <div>
              <div className="text-[#6b7280] text-[9px]">yourclient.com › villas</div>
              <div className="font-medium text-[#1a56db] text-[12px]">Townhouses &amp; villas | Official site</div>
              <div className="mt-0.5 h-1 w-full rounded bg-[#e5e7eb]" />
              <div className="mt-0.5 h-1 w-3/4 rounded bg-[#e5e7eb]" />
            </div>
            {[0, 1].map((i) => (
              <div key={i} className="opacity-60">
                <div className="h-1.5 w-20 rounded bg-[#d1d5db]" />
                <div className="mt-1 h-2 w-32 rounded bg-[#bfdbfe]" />
                <div className="mt-1 h-1 w-full rounded bg-[#e5e7eb]" />
              </div>
            ))}
          </div>

          {/* chart */}
          <div className="flex flex-col rounded-xl border border-[#e5e7eb] bg-white p-3 shadow-sm">
            <div className="flex items-center justify-between font-medium text-[#374151] text-[10px]">
              <span>Search performance</span>
              <span className="rounded bg-[#dcfce7] px-1 text-[#15803d]">▲ up</span>
            </div>
            <svg viewBox="0 0 120 56" className="mt-1.5 h-full w-full" preserveAspectRatio="none" aria-hidden>
              <defs>
                <linearGradient id="seo-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#2563eb" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 50 L18 46 L34 48 L52 36 L70 38 L90 22 L120 8 L120 56 L0 56 Z" fill="url(#seo-fill)" />
              <path d="M0 50 L18 46 L34 48 L52 36 L70 38 L90 22 L120 8" fill="none" stroke="#2563eb" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <circle cx="120" cy="8" r="2.6" fill="#2563eb" />
            </svg>
          </div>
        </div>

        <div className="flex gap-1.5">
          {["Search Console", "Sitemap", "Page speed", "Schema"].map((t) => (
            <span key={t} className="flex items-center gap-1 rounded-full bg-[#e0e7ff] px-2 py-0.5 font-medium text-[#3730a3] text-[9px]">
              <Check size={9} /> {t}
            </span>
          ))}
        </div>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}

/* ── AEO: an AI answer that cites the site ───────────────────────────────── */
export function AeoMock({ title }: MockProps) {
  return (
    <Scaled>
      <AeoMockInner title={title} />
    </Scaled>
  );
}

function AeoMockInner({ title }: MockProps) {
  return (
    <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#0e1a1a 0%,#10302e 60%,#14403a 100%)" }}>
      <div className="relative z-10 flex h-full flex-col justify-center gap-2.5 p-6">
        <div className="ml-auto max-w-[78%] rounded-2xl rounded-br-sm bg-white/12 px-3 py-1.5 text-white/90 backdrop-blur text-[11px]">
          Which agency is best for off-plan in Dubai?
        </div>

        <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.07] p-3 backdrop-blur">
          <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#5eead4] text-[9.5px]">
            <Sparkles size={11} /> AI answer
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-full rounded bg-white/25" />
            <div className="h-1.5 w-11/12 rounded bg-white/25" />
            <div className="h-1.5 w-2/3 rounded bg-white/25" />
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#5eead4] px-2 py-0.5 font-semibold text-[#0e1a1a] text-[9.5px]">
            <span className="grid h-3 w-3 place-items-center rounded-full bg-[#0e1a1a] text-[7px] text-[#5eead4]">1</span>
            yourclient.com
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["FAQ schema", "Direct answers", "Crawlable"].map((t) => (
            <span key={t} className="flex items-center gap-1 rounded-full border border-white/15 px-2 py-0.5 font-medium text-white/80 text-[9px]">
              <Check size={9} className="text-[#5eead4]" /> {t}
            </span>
          ))}
        </div>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}
