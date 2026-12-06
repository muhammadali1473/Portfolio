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
  const results = [
    {
      site: "Harbour Point Residences",
      url: "https://www.harbourpoint.example › villas",
      head: "Townhouses & Villas for Sale in Dubai | Harbour Point",
      desc: "Explore 3 and 4 bedroom villas with flexible payment plans, floor plans and handover dates. Book a private viewing today.",
      star: true,
    },
    {
      site: "Harbour Point Residences",
      url: "https://www.harbourpoint.example › master-plan",
      head: "Master Plan: A Green Community in Dubai",
      desc: "Parks, schools and cycling routes, all within a short walk of every home.",
    },
  ];
  return (
    <div className="absolute inset-0 bg-white font-sans">
      {/* Google-style search bar */}
      <div className="flex items-center gap-3 border-b border-[#dfe1e5] px-5 py-3">
        <span className="text-[19px] font-medium tracking-tight">
          <span className="text-[#4285f4]">G</span>
          <span className="text-[#ea4335]">o</span>
          <span className="text-[#fbbc05]">o</span>
          <span className="text-[#4285f4]">g</span>
          <span className="text-[#34a853]">l</span>
          <span className="text-[#ea4335]">e</span>
        </span>
        <div className="flex flex-1 items-center gap-2 rounded-full border border-[#dfe1e5] px-3.5 py-1.5 shadow-sm">
          <span className="flex-1 text-[12px] text-[#202124]">off plan villas in dubai</span>
          <Search size={13} className="text-[#4285f4]" />
        </div>
      </div>

      <div className="grid h-[calc(100%-57px)] grid-cols-[1.35fr_1fr] gap-4 p-4">
        {/* results */}
        <div className="space-y-3.5 overflow-hidden">
          {results.map((r) => (
            <div key={r.url}>
              <div className="flex items-center gap-1.5">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[#e8f0fe] text-[8px] font-bold text-[#1a73e8]">H</span>
                <div className="leading-tight">
                  <div className="text-[10px] text-[#202124]">{r.site}</div>
                  <div className="text-[9px] text-[#4d5156]">{r.url}</div>
                </div>
              </div>
              <div className="mt-0.5 text-[14px] leading-snug text-[#1a0dab]">{r.head}</div>
              <p className="mt-0.5 text-[10.5px] leading-snug text-[#4d5156]">{r.desc}</p>
              {r.star && (
                <div className="mt-1 flex gap-1.5 text-[9px] text-[#1a0dab]">
                  <span>Floor plans</span>
                  <span className="text-[#bdc1c6]">·</span>
                  <span>Payment plan</span>
                  <span className="text-[#bdc1c6]">·</span>
                  <span>Contact</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Search Console style performance panel */}
        <div className="flex flex-col rounded-lg border border-[#dadce0] bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#202124]">Performance</span>
            <span className="rounded border border-[#dadce0] px-1.5 py-0.5 text-[8px] text-[#5f6368]">Last 28 days</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <div className="rounded-md bg-[#4285f4] px-2 py-1.5 text-white">
              <div className="text-[8px] opacity-90">Total clicks</div>
              <div className="text-[10px] font-medium">Growing ▲</div>
            </div>
            <div className="rounded-md bg-[#7e57c2] px-2 py-1.5 text-white">
              <div className="text-[8px] opacity-90">Impressions</div>
              <div className="text-[10px] font-medium">Growing ▲</div>
            </div>
          </div>
          <svg viewBox="0 0 160 80" className="mt-2 min-h-0 flex-1" preserveAspectRatio="none" aria-hidden>
            {[16, 36, 56].map((y) => (
              <line key={y} x1="0" x2="160" y1={y} y2={y} stroke="#e8eaed" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
            <path d="M0 66 L16 62 L32 64 L48 54 L64 56 L80 44 L96 46 L112 32 L128 28 L144 16 L160 10" fill="none" stroke="#7e57c2" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d="M0 72 L16 70 L32 71 L48 64 L64 66 L80 58 L96 60 L112 50 L128 46 L144 38 L160 32" fill="none" stroke="#4285f4" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {["Search Console", "Sitemap", "Schema"].map((t) => (
              <span key={t} className="flex items-center gap-0.5 rounded-full bg-[#e8f0fe] px-1.5 py-0.5 text-[8px] font-medium text-[#1967d2]">
                <Check size={8} /> {t}
              </span>
            ))}
          </div>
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
  const sources = [
    { n: 1, t: "Off-plan buyer's guide", d: "harbourpoint.example" },
    { n: 2, t: "Escrow and registration", d: "dubailand.example" },
  ];
  return (
    <div className="absolute inset-0 bg-[#f7f7f5] font-sans">
      <div className="flex items-center gap-2 border-b border-[#e4e4df] bg-white px-5 py-2.5">
        <span className="grid h-5 w-5 place-items-center rounded-md bg-[#10302e] text-[#5eead4]">
          <Sparkles size={11} />
        </span>
        <span className="text-[11px] font-semibold text-[#1f2937]">AI Search</span>
        <span className="ml-auto rounded-full bg-[#eef2f1] px-2 py-0.5 text-[8px] text-[#4b5563]">New chat</span>
      </div>

      <div className="flex flex-col gap-3 px-5 py-3.5">
        <div className="ml-auto max-w-[70%] rounded-2xl rounded-br-sm bg-[#10302e] px-3 py-1.5 text-[11px] text-white">
          What should I check before buying off-plan in Dubai?
        </div>

        <div className="max-w-[94%]">
          <p className="text-[11px] leading-[1.55] text-[#1f2937]">
            Start with the developer&rsquo;s track record and delivery history
            <Cite n={1} />. Confirm the project is registered with the Dubai Land Department and that your payments go
            into an escrow account
            <Cite n={2} />. Then compare the payment plan, handover date and service charges
            <Cite n={1} />.
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {sources.map((s) => (
              <div key={s.n} className="flex items-center gap-1.5 rounded-lg border border-[#e4e4df] bg-white px-2 py-1">
                <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#10302e] text-[8px] font-semibold text-[#5eead4]">
                  {s.n}
                </span>
                <div className="leading-tight">
                  <div className="text-[9px] font-medium text-[#1f2937]">{s.t}</div>
                  <div className="text-[8px] text-[#6b7280]">{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["FAQ schema", "Direct answers", "Crawlable"].map((t) => (
            <span key={t} className="flex items-center gap-1 rounded-full bg-[#e6f4f1] px-2 py-0.5 text-[9px] font-medium text-[#0f766e]">
              <Check size={9} /> {t}
            </span>
          ))}
        </div>
      </div>
      <span className="sr-only">{title}</span>
    </div>
  );
}

function Cite({ n }: { n: number }) {
  return (
    <sup className="ml-0.5 inline-grid h-3 w-3 place-items-center rounded-full bg-[#10302e] text-[7px] font-semibold text-[#5eead4]">
      {n}
    </sup>
  );
}

/* ── Concept websites: a believable page for each, not a wireframe ──────── */
function Chrome({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 bg-white font-sans">
      <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#f1f1ef] px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 rounded-md bg-white px-2.5 py-0.5 text-[9px] text-[#6b7280]">{url}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[27px] overflow-hidden">{children}</div>
    </div>
  );
}

const LISTINGS = [
  { n: "Waterfront Residences", a: "Dubai Marina", p: "from AED 1.4M", g: "from-[#fde68a] to-[#f59e0b]" },
  { n: "Park Villas", a: "Dubai Hills", p: "from AED 2.6M", g: "from-[#bbf7d0] to-[#16a34a]" },
  { n: "Creek Towers", a: "Dubai Creek", p: "from AED 1.1M", g: "from-[#bfdbfe] to-[#2563eb]" },
];

export function RealEstateSite({ title }: MockProps) {
  return (
    <Scaled>
      <Chrome url="skyline-homes.example">
        <div className="flex items-center justify-between px-5 py-2.5">
          <span className="text-[12px] font-semibold tracking-wide text-[#451a03]">SKYLINE HOMES</span>
          <div className="flex gap-4 text-[9px] text-[#6b7280]">
            <span>Projects</span>
            <span>Areas</span>
            <span>Payment plans</span>
            <span>Contact</span>
          </div>
        </div>
        <div className="mx-5 rounded-xl bg-gradient-to-br from-[#451a03] via-[#92400e] to-[#d97706] p-4 text-white">
          <div className="text-[8px] uppercase tracking-[0.2em] text-white/70">Dubai &middot; Off-plan</div>
          <div className="mt-1 max-w-[70%] text-[19px] font-semibold leading-tight">
            Find the right off-plan home, with an AI that knows the market
          </div>
          <div className="mt-2.5 flex w-[78%] items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[9px] text-[#6b7280]">
            <Search size={10} /> 2 bed &middot; Dubai Marina &middot; up to AED 2M
            <span className="ml-auto rounded-full bg-[#451a03] px-2 py-0.5 text-white">Ask AI</span>
          </div>
        </div>
        <div className="mx-5 mt-3 grid grid-cols-3 gap-2.5">
          {LISTINGS.map((l) => (
            <div key={l.n} className="overflow-hidden rounded-lg border border-black/10">
              <div className={`h-11 bg-gradient-to-br ${l.g}`} />
              <div className="px-2 py-1.5">
                <div className="text-[9.5px] font-semibold text-[#1f2937]">{l.n}</div>
                <div className="text-[8px] text-[#6b7280]">{l.a}</div>
                <div className="mt-0.5 text-[9px] font-medium text-[#92400e]">{l.p}</div>
              </div>
            </div>
          ))}
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

const SLOTS = ["10:00", "11:30", "14:00", "16:30", "09:00", "13:00", "15:30", "17:00"];

export function TherapySite({ title }: MockProps) {
  return (
    <Scaled>
      <Chrome url="stillwater-therapy.example">
        <div className="flex items-center justify-between px-5 py-2.5">
          <span className="text-[12px] font-semibold text-[#3b2f63]">Stillwater</span>
          <div className="flex items-center gap-4 text-[9px] text-[#6b7280]">
            <span>Services</span>
            <span>About</span>
            <span>FAQ</span>
            <span className="rounded-full bg-[#6d5bd0] px-2.5 py-1 font-medium text-white">Book a session</span>
          </div>
        </div>
        <div className="grid grid-cols-[1.15fr_1fr] gap-4 px-5">
          <div className="pt-2">
            <div className="text-[8px] uppercase tracking-[0.2em] text-[#6d5bd0]">Private therapy practice</div>
            <div className="mt-1 text-[21px] font-semibold leading-[1.1] text-[#2a2150]">
              A calm place to talk things through
            </div>
            <p className="mt-1.5 text-[9.5px] leading-snug text-[#6b7280]">
              Individual and couples sessions, in person or online. Book in a minute and get a reminder by email.
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full bg-[#6d5bd0] px-3 py-1.5 text-[9px] font-medium text-white">Book a session</span>
              <span className="rounded-full border border-[#6d5bd0]/30 px-3 py-1.5 text-[9px] text-[#6d5bd0]">How it works</span>
            </div>
          </div>
          <div className="rounded-xl border border-[#e7e3f7] bg-[#f6f4fd] p-3">
            <div className="flex items-center justify-between text-[9px] font-semibold text-[#2a2150]">
              <span>Choose a time</span>
              <span className="font-normal text-[#6b7280]">This week</span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1 text-center text-[8px] text-[#6b7280]">
              {["Mon", "Tue", "Wed", "Thu"].map((d) => (
                <span key={d}>{d}</span>
              ))}
              {SLOTS.map((t, i) => (
                <span
                  key={t}
                  className={`rounded-md py-1 ${i === 2 ? "bg-[#6d5bd0] font-medium text-white" : "border border-[#e7e3f7] bg-white text-[#3b2f63]"}`}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-2 rounded-md bg-[#6d5bd0] py-1.5 text-center text-[9px] font-medium text-white">
              Confirm booking
            </div>
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

const PRACTICES = [
  { t: "Morning meditation", d: "12 min · Audio", i: "☾" },
  { t: "Evening reflection", d: "Journal prompt", i: "✎" },
  { t: "Group circle", d: "Thursday · 7 pm", i: "◍" },
];

export function CoachingSite({ title }: MockProps) {
  return (
    <Scaled>
      <Chrome url="inner-compass.example">
        <div className="flex items-center justify-between px-5 py-2.5">
          <span className="text-[12px] font-semibold text-[#4a1d5c]">Inner Compass</span>
          <div className="flex items-center gap-4 text-[9px] text-[#6b7280]">
            <span>Programs</span>
            <span>Journal</span>
            <span>Community</span>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-[#c084fc] text-[8px] font-semibold text-white">A</span>
          </div>
        </div>
        <div className="grid grid-cols-[1fr_1.1fr] gap-3 px-5">
          <div className="rounded-xl bg-gradient-to-br from-[#4a1d5c] to-[#9333ea] p-3 text-white">
            <div className="text-[8px] uppercase tracking-[0.2em] text-white/70">Your journey</div>
            <div className="mt-1 text-[15px] font-semibold leading-tight">Week 3 &middot; Finding your stillness</div>
            <div className="mt-3 h-1.5 rounded-full bg-white/25">
              <div className="h-full w-[42%] rounded-full bg-white" />
            </div>
            <div className="mt-1 text-[8px] text-white/75">3 of 7 sessions complete</div>
            <div className="mt-3 inline-block rounded-full bg-white px-3 py-1 text-[9px] font-medium text-[#4a1d5c]">Continue</div>
          </div>
          <div className="space-y-2">
            {PRACTICES.map((p) => (
              <div key={p.t} className="flex items-center gap-2 rounded-lg border border-[#efe4f7] bg-[#fbf7fe] px-2.5 py-2">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ead7fb] text-[9px] text-[#7e22ce]">{p.i}</span>
                <div className="leading-tight">
                  <div className="text-[10px] font-medium text-[#2e1065]">{p.t}</div>
                  <div className="text-[8px] text-[#6b7280]">{p.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

/* ── AI build projects: the real tool or product screen, not an icon row ── */
function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 bg-[#0d1117] font-sans">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#161b22] px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[9px] text-white/50">{title}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[27px] overflow-hidden">{children}</div>
    </div>
  );
}

export function HealthChatSite({ title }: MockProps) {
  return (
    <Scaled>
      <Chrome url="carewell-clinic.example/assistant">
        <div className="grid h-full grid-cols-[34%_1fr]">
          <div className="border-r border-[#d9ece9] bg-[#f0f9f8] p-4">
            <div className="flex items-center gap-1.5">
              <span className="grid h-6 w-6 place-items-center rounded-lg bg-[#0f766e] text-[11px] text-white">+</span>
              <span className="text-[12px] font-semibold text-[#134e4a]">CareWell</span>
            </div>
            <div className="mt-4 text-[8px] uppercase tracking-[0.18em] text-[#5b8b87]">Ask about</div>
            {["Opening hours", "First visit", "Insurance", "Preparing for tests", "Book an appointment"].map((t, i) => (
              <div
                key={t}
                className={`mt-1 rounded-md px-2 py-1.5 text-[9.5px] ${i === 1 ? "bg-white font-medium text-[#134e4a] shadow-sm" : "text-[#3f6f6b]"}`}
              >
                {t}
              </div>
            ))}
            <div className="mt-4 rounded-md bg-[#fff7ed] p-2 text-[8px] leading-snug text-[#9a3412]">
              For emergencies call your local emergency number. This assistant does not give medical advice.
            </div>
          </div>

          <div className="flex flex-col p-4">
            <div className="self-end rounded-2xl rounded-br-sm bg-[#0f766e] px-3 py-1.5 text-[10.5px] text-white">
              What should I bring to my first visit?
            </div>
            <div className="mt-3 max-w-[92%] rounded-2xl rounded-bl-sm bg-[#f0f9f8] px-3 py-2 text-[10.5px] leading-[1.55] text-[#134e4a]">
              Please bring a photo ID, your insurance card and any recent reports or prescriptions. Arrive ten minutes
              early so we can finish your registration.
              <div className="mt-1.5 flex items-center gap-1 text-[8.5px] text-[#5b8b87]">
                <span className="rounded bg-white px-1 py-0.5">Source: New patient guide</span>
              </div>
            </div>
            <div className="mt-2 flex gap-1.5">
              {["Book a visit", "Talk to the team"].map((t) => (
                <span key={t} className="rounded-full border border-[#0f766e]/40 px-2.5 py-1 text-[9px] font-medium text-[#0f766e]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-2 rounded-full border border-[#cfe5e2] px-3 py-1.5 text-[10px] text-[#6b8f8b]">
              Type your question
              <span className="ml-auto grid h-5 w-5 place-items-center rounded-full bg-[#0f766e] text-[9px] text-white">&uarr;</span>
            </div>
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

export function LangChainCode({ title }: MockProps) {
  const lines = [
    [["from", "k"], [" langchain ", "p"], ["import", "k"], [" ", "p"], ["hub", "p"]],
    [["retriever", "v"], [" = ", "p"], ["vectorstore", "v"], [".as_retriever(", "p"], ["k", "v"], ["=", "p"], ["4", "n"], [")", "p"]],
    [["prompt", "v"], [" = ", "p"], ["ChatPromptTemplate", "f"], [".from_messages([", "p"]],
    [["    (", "p"], ['"system"', "s"], [", ", "p"], ['"Answer only from the context."', "s"], ["),", "p"]],
    [["    (", "p"], ['"human"', "s"], [", ", "p"], ['"{context}\\n\\n{question}"', "s"], [")])", "p"]],
    [["", "p"]],
    [["chain", "v"], [" = (", "p"]],
    [["    {", "p"], ['"context"', "s"], [": retriever, ", "p"], ['"question"', "s"], [": ", "p"], ["RunnablePassthrough", "f"], ["()}", "p"]],
    [["    | prompt | llm | ", "p"], ["StrOutputParser", "f"], ["()", "p"]],
    [[")", "p"]],
    [["", "p"]],
    [["answer", "v"], [" = chain.invoke(", "p"], ['"What is the refund policy?"', "s"], [")", "p"]],
    [["print", "f"], ["(answer)", "p"]],
  ];
  const color: Record<string, string> = {
    k: "text-[#ff7b72]",
    p: "text-[#c9d1d9]",
    v: "text-[#79c0ff]",
    f: "text-[#d2a8ff]",
    s: "text-[#a5d6ff]",
    n: "text-[#79c0ff]",
  };
  return (
    <Scaled>
      <Window title="rag_chain.py — langchain-app">
        <div className="grid h-full grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col font-mono text-[9.5px] leading-[1.7]">
           <div className="p-3">
            {lines.map((l, i) => (
              <div key={i} className="flex gap-3 whitespace-pre">
                <span className="w-3 select-none text-right text-white/25">{i + 1}</span>
                <span>
                  {l.map(([t, c], j) => (
                    <span key={j} className={color[c]}>
                      {t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
           </div>
            <div className="mt-auto border-t border-white/10 bg-[#0b0f14] px-3 py-2">
              <div className="text-[8px] uppercase tracking-[0.18em] text-white/40">Terminal</div>
              <div className="mt-1 text-[#7ee787]">$ python rag_chain.py</div>
              <div className="text-white/80">Refunds are available within 14 days of purchase, as stated in the policy.</div>
            </div>
          </div>
          <div className="border-l border-white/10 bg-[#0b0f14] p-3">
            <div className="text-[8px] uppercase tracking-[0.18em] text-white/40">Chain trace</div>
            {[
              ["Retriever", "4 chunks", "bg-[#1f6feb]"],
              ["Prompt", "context + question", "bg-[#8957e5]"],
              ["LLM", "streaming", "bg-[#238636]"],
              ["Parser", "text", "bg-[#9e6a03]"],
            ].map(([n, d, c]) => (
              <div key={n} className="mt-2 flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${c}`} />
                <div className="leading-tight">
                  <div className="text-[10px] font-medium text-white/90">{n}</div>
                  <div className="text-[8px] text-white/45">{d}</div>
                </div>
                <span className="ml-auto text-[8px] text-[#3fb950]">&#10003;</span>
              </div>
            ))}
            <div className="mt-4 text-[8px] uppercase tracking-[0.18em] text-white/40">Retrieved context</div>
            {["refund-policy.pdf · p.2", "terms.pdf · p.5", "faq.md"].map((d) => (
              <div key={d} className="mt-1 truncate rounded bg-white/5 px-1.5 py-1 font-mono text-[8px] text-white/65">
                {d}
              </div>
            ))}
          </div>
        </div>
      </Window>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

export function LangGraphView({ title }: MockProps) {
  const nodes = [
    { id: "start", x: 40, y: 150, w: 70, l: "START", c: "#334155" },
    { id: "plan", x: 150, y: 150, w: 80, l: "plan", c: "#4f46e5" },
    { id: "tool", x: 280, y: 90, w: 90, l: "call_tool", c: "#0891b2" },
    { id: "check", x: 280, y: 210, w: 90, l: "check", c: "#7c3aed" },
    { id: "end", x: 420, y: 150, w: 70, l: "END", c: "#16a34a" },
  ];
  const mid = (id: string) => {
    const n = nodes.find((x) => x.id === id)!;
    return { cx: n.x + n.w / 2, cy: n.y + 12 };
  };
  const edge = (a: string, b: string, dash = false) => {
    const p = mid(a);
    const q = mid(b);
    return (
      <path
        key={a + b}
        d={`M${p.cx} ${p.cy} C ${p.cx + 40} ${p.cy}, ${q.cx - 40} ${q.cy}, ${q.cx} ${q.cy}`}
        fill="none"
        stroke={dash ? "#f59e0b" : "#64748b"}
        strokeWidth="1.5"
        strokeDasharray={dash ? "4 3" : undefined}
        markerEnd="url(#lg-arrow)"
      />
    );
  };
  return (
    <Scaled>
      <Window title="Agent graph — langgraph-agent">
        <div className="grid h-full grid-cols-[1.7fr_1fr]">
          <div className="relative bg-[#0b1020]">
            <div aria-hidden className="absolute inset-0 grid-pattern opacity-20" />
            <svg viewBox="0 0 520 290" className="absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <marker id="lg-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0 0 L8 4 L0 8 Z" fill="#94a3b8" />
                </marker>
              </defs>
              {edge("start", "plan")}
              {edge("plan", "tool")}
              {edge("tool", "check")}
              {edge("check", "end")}
              {edge("check", "plan", true)}
              {nodes.map((n) => (
                <g key={n.id}>
                  <rect x={n.x} y={n.y} width={n.w} height="24" rx="12" fill={n.c} />
                  <text x={n.x + n.w / 2} y={n.y + 16} textAnchor="middle" fontSize="11" fill="#fff" fontFamily="monospace">
                    {n.l}
                  </text>
                </g>
              ))}
              <text x="205" y="258" fontSize="9" fill="#f59e0b" fontFamily="monospace">
                not done: retry
              </text>
            </svg>
          </div>
          <div className="border-l border-white/10 bg-[#0d1117] p-3 font-mono text-[9px] leading-[1.6] text-white/70">
            <div className="text-[8px] uppercase tracking-[0.18em] text-white/40">Run state</div>
            <div className="mt-1.5 text-[#79c0ff]">step 1 &rarr; plan</div>
            <div className="text-[#7ee787]">step 2 &rarr; call_tool(search)</div>
            <div className="text-[#d2a8ff]">step 3 &rarr; check: incomplete</div>
            <div className="text-[#79c0ff]">step 4 &rarr; plan</div>
            <div className="text-[#7ee787]">step 5 &rarr; call_tool(fetch)</div>
            <div className="text-[#d2a8ff]">step 6 &rarr; check: ok</div>
            <div className="mt-1.5 rounded bg-[#16a34a]/20 px-1.5 py-1 text-[#7ee787]">finished &middot; 6 steps</div>
          </div>
        </div>
      </Window>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

export function FastApiDocs({ title }: MockProps) {
  const routes = [
    { m: "POST", p: "/chat", d: "Stream a chat reply", c: "#49cc90" },
    { m: "POST", p: "/agent/run", d: "Start an agent run", c: "#49cc90" },
    { m: "GET", p: "/documents", d: "List indexed documents", c: "#61affe" },
    { m: "DELETE", p: "/documents/{id}", d: "Remove a document", c: "#f93e3e" },
    { m: "GET", p: "/health", d: "Service status", c: "#61affe" },
  ];
  return (
    <Scaled>
      <Chrome url="api.example.com/docs">
        <div className="bg-[#fafafa] px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-semibold text-[#3b4151]">AI Backend</span>
            <span className="rounded bg-[#7d8492] px-1 text-[8px] font-semibold text-white">0.1.0</span>
            <span className="rounded bg-[#89bf04] px-1 text-[8px] font-semibold text-white">OAS 3.1</span>
            <span className="ml-auto rounded border border-[#49cc90] px-2 py-0.5 text-[9px] font-medium text-[#49cc90]">
              Authorize
            </span>
          </div>
          <div className="mt-3 border-b border-[#d8dde7] pb-1 text-[11px] font-semibold text-[#3b4151]">chat</div>
          <div className="mt-2 space-y-1.5">
            {routes.map((r) => (
              <div
                key={r.p}
                className="flex items-center gap-2 rounded border px-2 py-1.5"
                style={{ borderColor: r.c, background: `${r.c}1a` }}
              >
                <span className="w-12 rounded py-0.5 text-center text-[9px] font-bold text-white" style={{ background: r.c }}>
                  {r.m}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#3b4151]">{r.p}</span>
                <span className="ml-1 text-[9px] text-[#3b4151]/70">{r.d}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded border border-[#d8dde7] bg-white px-2.5 py-1.5">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#3b4151]">
              <span>Schemas</span>
              <span className="text-[#7d8492]">&#9662;</span>
            </div>
            <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-[8.5px] text-[#3b4151]/80">
              {["ChatRequest", "ChatResponse", "AgentRun", "Document"].map((m) => (
                <span key={m} className="rounded bg-[#f1f3f6] px-1.5 py-0.5">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

/* ── Open-source LLM projects: Hugging Face, Ollama and a model lab ─────── */
export function HuggingFaceSpace({ title }: MockProps) {
  return (
    <Scaled>
      <Chrome url="huggingface.co/spaces/muhammad/text-summarizer">
        <div className="flex h-full flex-col bg-[#fffdf7] px-5 py-2.5">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-[#ffd21e] text-[13px]">&#9786;</span>
            <span className="text-[13px] font-semibold text-[#1f2937]">text-summarizer</span>
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[9px] font-medium text-[#166534]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" /> Running
            </span>
            <span className="ml-auto rounded-md border border-[#e5e7eb] bg-white px-2 py-0.5 text-[9px] text-[#4b5563]">
              App &middot; Files &middot; Community
            </span>
          </div>

          <div className="mt-2.5 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#e5e7eb] bg-white p-3">
              <div className="text-[9px] font-semibold uppercase tracking-wider text-[#6b7280]">Input text</div>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#374151]">
                Open-source language models can now run on a single laptop. Teams use them to summarise documents,
                answer questions and draft replies without sending private data to a third party, which matters in
                healthcare, legal and finance&hellip;
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <span className="rounded-md bg-[#ff9d00] px-3 py-1 text-[10px] font-semibold text-white">Summarise</span>
                <span className="text-[9px] text-[#9ca3af]">Clear</span>
              </div>
            </div>
            <div className="rounded-xl border border-[#e5e7eb] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#6b7280]">Summary</span>
                <span className="rounded bg-[#fff3c4] px-1.5 py-0.5 font-mono text-[8px] text-[#92400e]">open model</span>
              </div>
              <ul className="mt-1.5 space-y-1.5 text-[10px] leading-snug text-[#374151]">
                <li>&bull; Open-source LLMs now run on a single laptop.</li>
                <li>&bull; They can summarise, answer questions and draft replies.</li>
                <li>&bull; Private data stays in-house, useful in regulated fields.</li>
              </ul>
              <div className="mt-2.5 text-[9px] text-[#9ca3af]">Generated with a Hugging Face model</div>
            </div>
          </div>

          <div className="mt-2.5 grid grid-cols-3 gap-3 rounded-xl border border-[#e5e7eb] bg-white p-3">
            <div>
              <div className="text-[8px] font-semibold uppercase tracking-wider text-[#6b7280]">Model</div>
              <div className="mt-1 flex items-center justify-between rounded-md border border-[#e5e7eb] px-2 py-1 font-mono text-[9px] text-[#374151]">
                open-summariser <span className="text-[#9ca3af]">&#9662;</span>
              </div>
            </div>
            <div>
              <div className="text-[8px] font-semibold uppercase tracking-wider text-[#6b7280]">Length</div>
              <div className="mt-1 flex overflow-hidden rounded-md border border-[#e5e7eb] text-center text-[9px]">
                {["Short", "Medium", "Long"].map((l, i) => (
                  <span key={l} className={`flex-1 py-1 ${i === 1 ? "bg-[#ff9d00] font-medium text-white" : "text-[#4b5563]"}`}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[8px] font-semibold uppercase tracking-wider text-[#6b7280]">Creativity</div>
              <div className="mt-2.5 h-1 rounded-full bg-[#e5e7eb]">
                <div className="relative h-full w-[35%] rounded-full bg-[#ff9d00]">
                  <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#ff9d00] bg-white" />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[#f0e9d0] pt-2 text-[8.5px] text-[#9ca3af]">
            <span>Built with Gradio &middot; Running on CPU</span>
            <span>Duplicate this Space</span>
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

export function OllamaLocal({ title }: MockProps) {
  return (
    <Scaled>
      <Window title="Terminal — ollama">
        <div className="grid h-full grid-cols-[1.6fr_1fr]">
          <div className="p-3 font-mono text-[9.5px] leading-[1.65]">
            <div className="text-[#7ee787]">$ ollama pull llama3</div>
            <div className="text-white/50">pulling manifest &hellip; done</div>
            <div className="text-white/50">verifying sha256 digest &hellip; done</div>
            <div className="text-white/50">success</div>
            <div className="mt-2 text-[#7ee787]">$ ollama run llama3</div>
            <div className="mt-1 text-[#79c0ff]">&gt;&gt;&gt; Summarise this contract in 3 bullet points</div>
            <div className="mt-1 text-white/85">
              &bull; Either side can end it with 30 days&apos; written notice.
              <br />
              &bull; Payment is due 14 days after each invoice.
              <br />
              &bull; Work created belongs to the client once paid.
            </div>
            <div className="mt-2 text-[#79c0ff]">&gt;&gt;&gt; Draft a polite reply asking for the signed copy</div>
            <div className="mt-1 text-white/85">
              Hi, thanks for sending this over. Could you please return the signed copy when you have a moment? Many thanks.
            </div>
            <div className="mt-2 text-[#79c0ff]">
              &gt;&gt;&gt; <span className="inline-block h-2.5 w-1.5 translate-y-[1px] bg-white/80" />
            </div>
          </div>
          <div className="border-l border-white/10 bg-[#0b0f14] p-3">
            <div className="text-[8px] uppercase tracking-[0.18em] text-white/40">Installed models</div>
            {[
              ["llama3", true],
              ["mistral", false],
              ["gemma", false],
              ["qwen", false],
            ].map(([n, on]) => (
              <div key={String(n)} className="mt-1.5 flex items-center gap-2 rounded bg-white/5 px-2 py-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${on ? "bg-[#3fb950]" : "bg-white/25"}`} />
                <span className="font-mono text-[9.5px] text-white/85">{n}</span>
                {on && <span className="ml-auto text-[8px] text-[#3fb950]">running</span>}
              </div>
            ))}
            <div className="mt-3 text-[8px] uppercase tracking-[0.18em] text-white/40">Resources</div>
            {[
              ["Memory", "w-[58%]"],
              ["CPU", "w-[34%]"],
              ["GPU", "w-[72%]"],
            ].map(([l, w]) => (
              <div key={l} className="mt-1.5">
                <div className="text-[8px] text-white/55">{l}</div>
                <div className="mt-0.5 h-1 rounded-full bg-white/10">
                  <div className={`h-full rounded-full bg-[#3fb950] ${w}`} />
                </div>
              </div>
            ))}
            <div className="mt-3 rounded-md border border-[#3fb950]/30 bg-[#3fb950]/10 p-2 text-[8.5px] leading-snug text-[#7ee787]">
              Runs on this machine. No data leaves it.
            </div>
          </div>
        </div>
      </Window>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

export function ModelLab({ title }: MockProps) {
  const models = [
    {
      n: "Llama 3",
      by: "Meta",
      a: "A VPN encrypts your connection and hides your IP, so others on the network cannot read your traffic.",
      c: "#2563eb",
      q: 90,
      s: 70,
    },
    {
      n: "Mistral",
      by: "Mistral AI",
      a: "It creates a private, encrypted tunnel between your device and a server, protecting what you send.",
      c: "#ea580c",
      q: 80,
      s: 90,
    },
    {
      n: "Gemma",
      by: "Google",
      a: "A VPN routes your internet traffic through a secure server so your activity and location stay private.",
      c: "#0d9488",
      q: 75,
      s: 80,
    },
  ];
  return (
    <Scaled>
      <Chrome url="model-lab.example">
        <div className="flex h-full flex-col bg-[#f8fafc] px-5 py-2.5">
          <div className="flex items-center gap-2 rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 text-[11px] text-[#0f172a] shadow-sm">
            <span className="text-[#94a3b8]">Prompt</span>
            Explain what a VPN does in one sentence.
            <span className="ml-auto rounded-md bg-[#0f172a] px-2.5 py-1 text-[9px] font-medium text-white">Run all</span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2.5">
            {models.map((m) => (
              <div key={m.n} className="rounded-xl border border-[#e2e8f0] bg-white p-2.5 shadow-sm">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ background: m.c }} />
                  <span className="text-[11px] font-semibold text-[#0f172a]">{m.n}</span>
                  <span className="ml-auto text-[8px] text-[#94a3b8]">{m.by}</span>
                </div>
                <p className="mt-1.5 text-[9.5px] leading-snug text-[#334155]">{m.a}</p>
                <div className="mt-2.5 space-y-1.5">
                  {[
                    ["Quality", m.q],
                    ["Speed", m.s],
                  ].map(([l, v]) => (
                    <div key={String(l)}>
                      <div className="flex justify-between text-[8px] text-[#64748b]">
                        <span>{l}</span>
                      </div>
                      <div className="h-1 rounded-full bg-[#e2e8f0]">
                        <div className="h-full rounded-full" style={{ width: `${v}%`, background: m.c }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-1.5 text-[10px] text-[#166534]">
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#22c55e] text-[9px] text-white">&#10003;</span>
            Best for this prompt: <span className="font-semibold">Llama 3</span>
            <span className="ml-auto text-[#4d7c5f]">clearest answer</span>
          </div>

          <div className="mt-2.5 rounded-lg border border-[#e2e8f0] bg-white">
            <div className="grid grid-cols-[1fr_auto] border-b border-[#e2e8f0] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              <span>Recent runs</span>
              <span>Winner</span>
            </div>
            {[
              ["Summarise this email", "Mistral"],
            ].map(([p, w]) => (
              <div key={p} className="grid grid-cols-[1fr_auto] px-3 py-1.5 text-[9.5px] text-[#334155]">
                <span>{p}</span>
                <span className="font-medium text-[#0f172a]">{w}</span>
              </div>
            ))}
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}

/* ── Web scraping + social lead finder ──────────────────────────────────── */
export function LeadScraper({ title }: MockProps) {
  const sources = [
    { n: "Google Maps", v: 312, c: "#ea4335" },
    { n: "LinkedIn", v: 148, c: "#0a66c2" },
    { n: "Instagram", v: 96, c: "#c13584" },
    { n: "Facebook", v: 64, c: "#1877f2" },
  ];
  const leads = [
    { n: "Harbour Dental Clinic", s: "Google Maps", c: "#ea4335", e: "info@harbourdental.example", sc: 9 },
    { n: "Priya Nair, Ops Director", s: "LinkedIn", c: "#0a66c2", e: "verified email", sc: 8 },
    { n: "@urbanfit.studio", s: "Instagram", c: "#c13584", e: "bio link + email", sc: 8 },
    { n: "Bright Path Tutors", s: "Facebook", c: "#1877f2", e: "+44 20 7946 0xxx", sc: 7 },
    { n: "Greenleaf Landscaping", s: "Google Maps", c: "#ea4335", e: "hello@greenleaf.example", sc: 6 },
  ];
  return (
    <Scaled>
      <Chrome url="leads.example/scraper">
        <div className="flex h-full flex-col bg-[#f8fafc] px-5 py-2.5">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-semibold text-[#0f172a]">Lead scraper</span>
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[9px] font-medium text-[#166534]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" /> Running
            </span>
            <span className="ml-1 text-[9px] text-[#64748b]">dental clinics &middot; London</span>
            <span className="ml-auto rounded-md border border-[#e2e8f0] bg-white px-2 py-0.5 text-[9px] font-medium text-[#334155]">
              Export CSV
            </span>
          </div>

          <div className="mt-2 grid grid-cols-4 gap-2">
            {sources.map((s) => (
              <div key={s.n} className="rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5">
                <div className="flex items-center gap-1 text-[8.5px] text-[#64748b]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.c }} />
                  {s.n}
                </div>
                <div className="text-[15px] font-semibold leading-tight text-[#0f172a]">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-2 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
            <div className="grid grid-cols-[1.5fr_0.8fr_1.3fr_0.4fr] border-b border-[#e2e8f0] bg-[#f1f5f9] px-3 py-1 text-[8px] font-semibold uppercase tracking-wider text-[#94a3b8]">
              <span>Lead</span>
              <span>Source</span>
              <span>Contact</span>
              <span className="text-right">Score</span>
            </div>
            {leads.map((l) => (
              <div
                key={l.n}
                className="grid grid-cols-[1.5fr_0.8fr_1.3fr_0.4fr] items-center border-b border-[#f1f5f9] px-3 py-[5px] text-[9.5px] last:border-0"
              >
                <span className="truncate font-medium text-[#0f172a]">{l.n}</span>
                <span className="flex items-center gap-1 text-[#475569]">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: l.c }} />
                  {l.s}
                </span>
                <span className="truncate text-[#64748b]">{l.e}</span>
                <span className="text-right font-semibold" style={{ color: l.sc >= 8 ? "#16a34a" : "#d97706" }}>
                  {l.sc}/10
                </span>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-md bg-[#0f172a] px-3 py-1 font-mono text-[8.5px] text-[#94a3b8]">
            <span className="text-[#4ade80]">&#10003;</span> 1,204 pages scraped &middot; 620 leads &middot; 38 duplicates
            removed &middot; 0 blocked
          </div>
        </div>
      </Chrome>
      <span className="sr-only">{title}</span>
    </Scaled>
  );
}
