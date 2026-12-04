"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowBigUp,
  Check,
  Heart,
  Mail,
  MessageCircle,
  Phone,
  Play,
  Plug,
  Repeat2,
  Send,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import { EASE } from "@/components/portfolio/motion";
import { PLATFORMS, SA_CLAUDE } from "@/components/portfolio/social-automation-data";

/**
 * The per-platform workflow stage on /automation/[platform].
 *
 *   Claude  →  MCP server  →  <platform>  →  what happens there  →  leads
 *
 * One shared clock (`step`, 0–3) drives every part, so the tool name under the
 * MCP node, the scene and the lead counter always agree. The "what happens
 * there" scene is different for each network, because the work is different:
 * LinkedIn runs a connection pipeline, X builds a thread, Facebook answers
 * inside a group, and so on.
 */

type Script = { tool: string; caption: string }[];

const SCRIPTS: Record<string, Script> = {
  linkedin: [
    { tool: "linkedin_search_posts", caption: "Finds people asking about your service and scores each one." },
    { tool: "linkedin_send_connection", caption: "Sends a personal note that mentions what they actually posted." },
    { tool: "linkedin_check_new_connections", caption: "Sees who accepted and matches them to the right offer." },
    { tool: "linkedin_send_dm", caption: "Starts the conversation and saves the warm reply as a lead." },
  ],
  x: [
    { tool: "x_search_tweets", caption: "Spots the topics your buyers are talking about right now." },
    { tool: "x_post_thread", caption: "Writes and schedules a thread in your voice." },
    { tool: "x_reply", caption: "Replies to the people who join in, helpfully and briefly." },
    { tool: "x_follow", caption: "Follows the right accounts and keeps the ones who engage as leads." },
  ],
  facebook: [
    { tool: "facebook_monitor_groups", caption: "Watches your niche groups for someone asking a question." },
    { tool: "facebook_comment", caption: "Answers with real help, not a sales pitch." },
    { tool: "facebook_react", caption: "Keeps the thread warm so the person comes back to you." },
    { tool: "facebook_route_enquiry", caption: "Sends the enquiry straight to your inbox as a lead." },
  ],
  instagram: [
    { tool: "instagram_scan_seed_accounts", caption: "Finds the reels your buyers are already commenting on." },
    { tool: "instagram_comment", caption: "Leaves a genuine comment so you get noticed." },
    { tool: "instagram_send_dm", caption: "Moves the warmest people into a private chat." },
    { tool: "instagram_save_lead", caption: "Saves interested buyers with what they asked for." },
  ],
  tiktok: [
    { tool: "tiktok_find_trends", caption: "Finds the videos your buyers are watching." },
    { tool: "tiktok_get_commenters", caption: "Picks out the commenters who show real intent." },
    { tool: "tiktok_comment", caption: "Engages the warmest viewers first." },
    { tool: "tiktok_send_dm", caption: "Turns the comment thread into a DM conversation." },
  ],
  reddit: [
    { tool: "reddit_watch_subreddits", caption: "Watches the subreddits where your buyers do their research." },
    { tool: "reddit_answer", caption: "Writes a genuinely useful answer, with no selling." },
    { tool: "reddit_check_fit", caption: "Mentions your offer only where it truly fits." },
    { tool: "reddit_send_dm", caption: "Replies to people who ask, within human-safe daily caps." },
  ],
};

const ACCENT: Record<string, string> = {
  linkedin: "#5aa5ff",
  x: "#e7e9ea",
  facebook: "#6aa9ff",
  instagram: "#ff6aa8",
  tiktok: "#25f4ee",
  reddit: "#ff7a45",
};

/** Lead icons per network: the way a lead usually reaches you from there. */
const LEAD_ICONS: Record<string, typeof Phone[]> = {
  linkedin: [UserCheck, MessageCircle, Phone],
  x: [MessageCircle, UserCheck, Mail],
  facebook: [Mail, MessageCircle, Phone],
  instagram: [MessageCircle, Heart, Phone],
  tiktok: [MessageCircle, UserCheck, Phone],
  reddit: [MessageCircle, Mail, UserCheck],
};

/* ------------------------------------------------------------------------- */

function useClock(active: boolean, reduce: boolean, count = 4, ms = 2300) {
  const [tick, setTick] = useState(reduce ? count - 1 : 0);
  useEffect(() => {
    if (!active || reduce) return;
    const t = setInterval(() => setTick((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [active, reduce, ms]);
  return { step: tick % count, cycle: Math.floor(tick / count) };
}

export function PlatformWorkflow({ slug }: { slug: string }) {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const { step, cycle } = useClock(inView, reduce);

  const plat = PLATFORMS.find((p) => p.slug === slug);
  const script = SCRIPTS[slug];
  const accent = ACCENT[slug] ?? "#e9b45a";
  if (!plat || !script) return null;

  const Scene = SCENES[slug];
  const leads = cycle + (step === 3 ? 1 : 0);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden bg-ink p-5 text-paper-2 sm:p-8"
      aria-label={`${plat.name} workflow: Claude calls the MCP server, which works on ${plat.name} and captures leads`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10%] -top-[40%] h-[180%] w-[45%] rotate-[18deg] bg-brush opacity-[0.05]"
      />

      {/* spine: Claude → MCP → platform */}
      <div className="relative grid grid-cols-[auto_1fr_auto_1fr_auto] items-start gap-x-2 sm:gap-x-4">
        <Node label="Claude" sub="the brain">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper-2 shadow-[0_10px_24px_rgba(0,0,0,0.4)] sm:h-[72px] sm:w-[72px]">
            <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-9 sm:w-9" fill={`#${SA_CLAUDE.hex}`} aria-hidden>
              <path d={SA_CLAUDE.path} />
            </svg>
          </span>
        </Node>

        <Wire accent={accent} reduce={reduce} />

        <Node label="MCP server" sub="the connector">
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.07] sm:h-[72px] sm:w-[72px]">
            <Plug className="h-6 w-6 sm:h-8 sm:w-8" style={{ color: accent }} strokeWidth={1.6} />
            {!reduce && (
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-2xl border"
                style={{ borderColor: accent }}
                animate={{ opacity: [0.7, 0], scale: [1, 1.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            )}
          </span>
        </Node>

        <Wire accent={accent} reduce={reduce} delay={0.6} />

        <Node label={plat.name} sub="the channel">
          <span
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-1 ring-white/25 sm:h-[72px] sm:w-[72px]"
            style={{ background: plat.bg }}
          >
            <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/45 via-white/5 to-transparent" />
            <svg viewBox="0 0 24 24" className="relative h-7 w-7 sm:h-9 sm:w-9" fill="#fff" aria-hidden>
              <path d={plat.icon.path} />
            </svg>
          </span>
        </Node>
      </div>

      {/* live tool call + caption */}
      <div className="relative mt-5 min-h-[64px] text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <code
              className="inline-block rounded-full border px-3 py-1 font-mono text-[11px] sm:text-xs"
              style={{ borderColor: `${accent}66`, color: accent }}
            >
              {script[step].tool}()
            </code>
            <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-[#cfc6b6]">
              {script[step].caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* scene → leads */}
      <div className="relative mt-4 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_260px]">
        <div className="relative min-h-[290px] overflow-hidden border border-white/10 bg-black/25 p-4 sm:p-5">
          <Scene s={step} accent={accent} reduce={reduce} />
          <StepDots step={step} accent={accent} />
        </div>

        <div className="hidden items-center lg:flex">
          <Wire accent={accent} reduce={reduce} delay={1.1} short />
        </div>

        <LeadsPanel slug={slug} step={step} leads={leads} accent={accent} reduce={reduce} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Shared pieces                                                             */
/* ------------------------------------------------------------------------- */

function Node({
  label,
  sub,
  children,
}: {
  label: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-[78px] flex-col items-center text-center sm:w-[110px]">
      {children}
      <span className="mt-2.5 text-[12px] font-medium text-paper-2 sm:text-sm">{label}</span>
      <span className="text-[9.5px] uppercase tracking-[0.18em] text-[#a79e8f]">{sub}</span>
    </div>
  );
}

/** Arrow with marching dashes and a dot that travels along it. */
function Wire({
  accent,
  reduce,
  delay = 0,
  short = false,
}: {
  accent: string;
  reduce: boolean;
  delay?: number;
  short?: boolean;
}) {
  return (
    <div
      className={`relative mt-[26px] h-5 sm:mt-[34px] ${short ? "w-12" : "w-full"}`}
      aria-hidden
    >
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <line x1="0" y1="10" x2="92" y2="10" stroke={accent} strokeOpacity="0.25" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <motion.line
          x1="0"
          y1="10"
          x2="92"
          y2="10"
          stroke={accent}
          strokeWidth="2"
          strokeDasharray="6 8"
          vectorEffect="non-scaling-stroke"
          animate={reduce ? undefined : { strokeDashoffset: [14, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
        />
        <polygon points="92,3 100,10 92,17" fill={accent} />
      </svg>
      {!reduce && (
        <motion.span
          className="absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full"
          style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
          animate={{ left: ["0%", "88%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay }}
        />
      )}
    </div>
  );
}

function StepDots({ step, accent }: { step: number; accent: string }) {
  return (
    <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="h-1 rounded-full transition-all duration-500"
          style={{
            width: i === step ? 22 : 6,
            background: i === step ? accent : "rgba(255,255,255,0.25)",
          }}
        />
      ))}
    </div>
  );
}

function Avatar({ tone = 0, size = 32 }: { tone?: number; size?: number }) {
  const tones = [
    "linear-gradient(135deg,#d6b48a,#8a5f3d)",
    "linear-gradient(135deg,#9ab5d1,#4d6a8c)",
    "linear-gradient(135deg,#c9a0b8,#7d4a66)",
    "linear-gradient(135deg,#a9c9a0,#5c8556)",
    "linear-gradient(135deg,#e3c07a,#a77c2c)",
  ];
  return (
    <span
      className="inline-block shrink-0 rounded-full ring-1 ring-white/20"
      style={{ width: size, height: size, background: tones[tone % tones.length] }}
    />
  );
}

function Bar({ w, o = 0.22 }: { w: string; o?: number }) {
  return <span className="block h-1.5 rounded bg-white" style={{ width: w, opacity: o }} />;
}

function Pop({
  show,
  children,
  className = "",
  delay = 0,
}: {
  show: boolean;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.45, ease: EASE, delay }}
          className={className}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Typing({ accent }: { accent: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accent }}
          animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------------- */
/* Leads panel                                                               */
/* ------------------------------------------------------------------------- */

function LeadsPanel({
  slug,
  step,
  leads,
  accent,
  reduce,
}: {
  slug: string;
  step: number;
  leads: number;
  accent: string;
  reduce: boolean;
}) {
  const icons = LEAD_ICONS[slug] ?? [MessageCircle, UserCheck, Phone];
  const hot = step === 3;
  return (
    <div className="relative flex flex-col border border-white/10 bg-black/25 p-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#a79e8f]">Leads</span>
        <motion.span
          className="flex h-8 w-8 items-center justify-center rounded-full"
          style={{ background: `${accent}26`, color: accent }}
          animate={reduce || !hot ? { rotate: 0 } : { rotate: [0, -18, 14, -12, 8, 0] }}
          transition={{ duration: 0.7 }}
          key={`ring-${leads}-${hot}`}
        >
          <Phone size={15} />
        </motion.span>
      </div>

      <div className="mt-3 space-y-2">
        {icons.map((Icon, i) => {
          const lit = hot ? true : i < step;
          return (
            <motion.div
              key={i}
              className="flex items-center gap-3 border border-white/10 px-3 py-2.5"
              animate={{
                opacity: lit ? 1 : 0.35,
                borderColor: lit && hot && i === 0 ? accent : "rgba(255,255,255,0.1)",
              }}
              transition={{ duration: 0.5 }}
            >
              <Avatar tone={i + 1} size={28} />
              <div className="min-w-0 flex-1 space-y-1.5">
                <Bar w={i === 0 ? "70%" : i === 1 ? "55%" : "62%"} o={0.4} />
                <Bar w="40%" o={0.18} />
              </div>
              <span style={{ color: lit ? accent : "#7d7568" }}>
                <Icon size={16} />
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-auto pt-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#a79e8f]">Captured today</p>
        <AnimatePresence mode="wait">
          <motion.p
            key={leads}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-0.5 text-4xl font-light tabular-nums text-paper-2"
          >
            {leads}
          </motion.p>
        </AnimatePresence>
        <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#cfc6b6]">
          <Check size={13} style={{ color: accent }} /> Saved to your CRM
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Scenes: one per network, each with its own motion                         */
/* ------------------------------------------------------------------------- */

type SceneProps = { s: number; accent: string; reduce: boolean };

/** LinkedIn: a connection pipeline. Prospects are scored, one gets a note,
 *  accepts, then receives a DM. */
function LinkedInScene({ s, accent, reduce }: SceneProps) {
  const people = [
    { n: "62%", h: "44%", score: "9/10" },
    { n: "48%", h: "60%", score: "7/10" },
    { n: "56%", h: "38%", score: "6/10" },
  ];
  const status = ["Scoring", "Note sent", "Connected", "DM sent"][s];
  return (
    <div className="relative space-y-2.5 pb-5">
      {s === 0 && !reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-x-0 z-10 h-10"
          style={{ background: `linear-gradient(transparent, ${accent}33, transparent)` }}
          initial={{ top: "-10%" }}
          animate={{ top: "85%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      )}
      {people.map((p, i) => (
        <motion.div
          key={i}
          layout
          className="flex items-center gap-3 border border-white/10 bg-white/[0.05] p-3"
          animate={{ opacity: s > 0 && i > 0 ? 0.35 : 1, borderColor: i === 0 && s > 0 ? accent : "rgba(255,255,255,0.1)" }}
          transition={{ duration: 0.5 }}
        >
          <Avatar tone={i} size={38} />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Bar w={p.n} o={0.5} />
            <Bar w={p.h} o={0.2} />
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={i === 0 ? status : p.score}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium"
              style={{ background: `${accent}26`, color: accent }}
            >
              {i === 0 && s === 2 && <Check size={12} />}
              {i === 0 ? status : p.score}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      ))}
      <Pop show={s === 3} className="ml-8 flex w-[78%] items-center gap-2 rounded-2xl rounded-bl-sm px-3 py-2.5 text-[12px] text-ink" delay={0.1}>
        <span className="flex w-full items-center gap-2 rounded-2xl rounded-bl-sm bg-paper-2 px-3 py-2.5">
          <Send size={13} className="shrink-0 text-ink" />
          <span className="truncate">Saw your post about off-plan, happy to share two options.</span>
        </span>
      </Pop>
    </div>
  );
}

/** X: a thread builds line by line, replies arrive, numbers tick up. */
function XScene({ s, accent, reduce }: SceneProps) {
  const tags = ["#AI", "#MCP", "#Dubai"];
  const likes = [0, 4, 18, 41][s];
  const follows = [0, 0, 3, 9][s];
  return (
    <div className="grid gap-4 pb-5 sm:grid-cols-[1fr_1fr]">
      <div>
        <div className="flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <motion.span
              key={t}
              className="flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]"
              style={{ borderColor: s === 0 ? accent : "rgba(255,255,255,0.15)", color: s === 0 ? accent : "#a79e8f" }}
              animate={s === 0 && !reduce ? { y: [0, -3, 0] } : { y: 0 }}
              transition={{ duration: 0.9, delay: i * 0.15, repeat: s === 0 ? Infinity : 0 }}
            >
              <TrendingUp size={11} /> {t}
            </motion.span>
          ))}
        </div>

        <div className="relative mt-4 space-y-2.5 pl-5">
          <motion.span
            aria-hidden
            className="absolute left-[7px] top-2 w-px origin-top bg-white/30"
            style={{ height: "calc(100% - 20px)" }}
            animate={{ scaleY: s >= 1 ? 1 : 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          />
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="relative border border-white/10 bg-white/[0.05] p-2.5"
              initial={false}
              animate={{ opacity: s >= 1 ? 1 : 0.15, x: s >= 1 ? 0 : -10 }}
              transition={{ duration: 0.5, delay: s === 1 ? i * 0.3 : 0 }}
            >
              <span className="absolute -left-[19px] top-3.5 h-2 w-2 rounded-full" style={{ background: accent }} />
              <Bar w={["90%", "75%", "55%"][i]} o={0.45} />
              <div className="mt-1.5"><Bar w={["60%", "80%", "35%"][i]} o={0.2} /></div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-2.5">
        <Pop show={s >= 2} className="ml-auto flex w-[85%] items-center gap-2 border border-white/10 bg-white/[0.05] p-2.5">
          <Avatar tone={1} size={24} />
          <div className="flex-1 space-y-1.5"><Bar w="80%" o={0.4} /><Bar w="45%" o={0.18} /></div>
          <MessageCircle size={13} style={{ color: accent }} />
        </Pop>
        <Pop show={s >= 2} delay={0.25} className="ml-auto flex w-[85%] items-center gap-2 border border-white/10 bg-white/[0.05] p-2.5">
          <Avatar tone={3} size={24} />
          <div className="flex-1 space-y-1.5"><Bar w="65%" o={0.4} /><Bar w="55%" o={0.18} /></div>
          <MessageCircle size={13} style={{ color: accent }} />
        </Pop>
        <div className="mt-2 flex gap-4 text-[12px] text-[#cfc6b6]">
          <Counter icon={<Heart size={13} />} value={likes} accent={accent} />
          <Counter icon={<Repeat2 size={13} />} value={Math.round(likes / 3)} accent={accent} />
          <Counter icon={<Users size={13} />} value={`+${follows}`} accent={accent} />
        </div>
      </div>
    </div>
  );
}

function Counter({ icon, value, accent }: { icon: React.ReactNode; value: number | string; accent: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span style={{ color: accent }}>{icon}</span>
      <AnimatePresence mode="popLayout">
        <motion.span
          key={String(value)}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Facebook: inside a group. A member asks, Claude answers, the enquiry flies
 *  to your inbox. */
function FacebookScene({ s, accent, reduce }: SceneProps) {
  return (
    <div className="relative pb-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[12px] text-[#cfc6b6]">
          <Users size={15} style={{ color: accent }} /> Property buyers group
        </div>
        <div className="flex -space-x-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <Avatar key={i} tone={i} size={22} />
          ))}
        </div>
      </div>

      <div className="mt-4 space-y-3">
        <motion.div
          className="flex max-w-[78%] items-start gap-2"
          animate={{ opacity: 1 }}
          initial={{ opacity: 0, y: 10 }}
          key="q"
        >
          <Avatar tone={2} size={30} />
          <div className="relative border border-white/10 bg-white/[0.07] px-3 py-2.5">
            <p className="text-[12px] text-paper-2">Anyone know a good off-plan option?</p>
            <AnimatePresence>
              {s >= 2 && (
                <motion.span
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 14 }}
                  className="absolute -bottom-2.5 right-2 flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] text-ink"
                  style={{ background: accent }}
                >
                  <Heart size={10} fill="currentColor" /> 1
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <div className="ml-10 min-h-[58px]">
          <Pop show={s >= 1} className="flex max-w-[80%] items-start gap-2">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper-2">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={`#${SA_CLAUDE.hex}`} aria-hidden><path d={SA_CLAUDE.path} /></svg>
            </span>
            <div className="border px-3 py-2.5" style={{ borderColor: `${accent}66`, background: `${accent}14` }}>
              {s === 1 ? <Typing accent={accent} /> : (
                <div className="space-y-1.5"><Bar w="170px" o={0.5} /><Bar w="120px" o={0.3} /></div>
              )}
            </div>
          </Pop>
        </div>
      </div>

      {/* enquiry envelope flying to the inbox */}
      <div className="absolute bottom-6 right-1 flex items-center gap-3">
        <AnimatePresence>
          {s === 3 && (
            <motion.span
              initial={{ x: -150, y: -30, opacity: 0, scale: 0.8 }}
              animate={reduce ? { x: 0, y: 0, opacity: 1, scale: 1 } : { x: [-150, -60, 0], y: [-30, -50, 0], opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
              style={{ color: accent }}
            >
              <Mail size={20} />
            </motion.span>
          )}
        </AnimatePresence>
        <span className="relative flex h-11 w-11 items-center justify-center border border-white/15 bg-white/[0.06]">
          <Mail size={18} className="text-paper-2" />
          <AnimatePresence>
            {s === 3 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ delay: 0.9, type: "spring", stiffness: 500, damping: 14 }}
                className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-ink"
                style={{ background: accent }}
              >
                1
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </div>
    </div>
  );
}

/** Instagram: a reel with hearts floating up, then a comment, a DM and a save. */
function InstagramScene({ s, accent, reduce }: SceneProps) {
  return (
    <div className="grid gap-4 pb-5 sm:grid-cols-[150px_1fr]">
      <div className="relative mx-auto h-[200px] w-[120px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#3a2a4a] to-[#20141f]">
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20"><Play size={15} className="text-white" fill="white" /></span>
        </span>
        {!reduce &&
          [0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="absolute bottom-3"
              style={{ right: 8 + (i % 2) * 14, color: accent }}
              animate={{ y: [0, -120], opacity: [0, 1, 0], x: [0, i % 2 ? 8 : -8] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
            >
              <Heart size={14} fill="currentColor" />
            </motion.span>
          ))}
      </div>

      <div className="flex flex-col justify-center gap-3">
        <Pop show={s >= 1} className="flex items-center gap-2.5 border border-white/10 bg-white/[0.06] p-3">
          <Avatar tone={4} size={26} />
          <div className="flex-1 space-y-1.5"><Bar w="85%" o={0.45} /><Bar w="50%" o={0.2} /></div>
          <MessageCircle size={14} style={{ color: accent }} />
        </Pop>
        <div className="relative min-h-[46px]">
          <Pop show={s >= 2} className="flex items-center gap-2.5 border p-3" delay={0.05}>
            <span className="flex w-full items-center gap-2.5" style={{ color: accent }}>
              <motion.span animate={reduce ? undefined : { x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
                <Send size={15} />
              </motion.span>
              <span className="text-[12px] text-paper-2">Private DM opened</span>
            </span>
          </Pop>
        </div>
        <Pop show={s === 3} className="flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium text-ink">
          <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5" style={{ background: accent }}>
            <Check size={13} /> Lead saved
          </span>
        </Pop>
      </div>
    </div>
  );
}

/** TikTok: a phone with a comment feed scrolling up. The warmest commenter is
 *  picked out, then answered in DM. */
function TikTokScene({ s, accent, reduce }: SceneProps) {
  const rows = [0, 1, 2, 3, 4, 5, 6, 7];
  return (
    <div className="grid gap-4 pb-5 sm:grid-cols-[170px_1fr]">
      <div className="relative mx-auto h-[220px] w-[132px] overflow-hidden rounded-[22px] border-2 border-white/20 bg-black">
        <div className="absolute inset-x-0 top-0 flex h-[90px] items-center justify-center bg-gradient-to-b from-[#1a1a1a] to-black">
          <Play size={20} className="text-white/80" fill="currentColor" />
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[90px] overflow-hidden bg-[#111] p-2">
          <motion.div
            animate={reduce ? undefined : { y: [0, -150] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="space-y-2"
          >
            {[...rows, ...rows].map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded px-1 py-0.5"
                style={{ outline: (r === 3 && s >= 1 && s <= 2) ? `1px solid ${accent}` : "none", background: r === 3 && s >= 1 && s <= 2 ? `${accent}1f` : "transparent" }}
              >
                <Avatar tone={r} size={14} />
                <div className="flex-1 space-y-1"><Bar w={`${55 + (r * 9) % 35}%`} o={0.45} /></div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3">
        <Pop show={s >= 1} className="border p-3">
          <div className="flex items-center gap-2.5" style={{ color: accent }}>
            <UserCheck size={15} />
            <span className="text-[12px] text-paper-2">Intent picked out: asked about price</span>
          </div>
        </Pop>
        <Pop show={s >= 2} className="flex items-center gap-2.5 border border-white/10 bg-white/[0.06] p-3" delay={0.05}>
          <Avatar tone={3} size={24} />
          <div className="flex-1 space-y-1.5"><Bar w="75%" o={0.45} /><Bar w="40%" o={0.2} /></div>
          <MessageCircle size={14} style={{ color: accent }} />
        </Pop>
        <Pop show={s === 3} className="flex items-center gap-2.5 border p-3">
          <div className="flex items-center gap-2.5" style={{ color: accent }}>
            <Send size={15} />
            <span className="text-[12px] text-paper-2">Comment turned into a DM</span>
          </div>
        </Pop>
      </div>
    </div>
  );
}

/** Reddit: a thread with an upvote column. Claude posts a helpful answer, the
 *  votes climb, and the offer is mentioned only where it fits. */
function RedditScene({ s, accent }: SceneProps) {
  const votes = [3, 3, 14, 27][s];
  return (
    <div className="space-y-3 pb-5">
      <div className="flex gap-3 border border-white/10 bg-white/[0.05] p-3">
        <div className="flex flex-col items-center text-[12px] text-[#cfc6b6]">
          <ArrowBigUp size={20} style={{ color: s >= 2 ? accent : "#7d7568" }} fill={s >= 2 ? accent : "none"} />
          <AnimatePresence mode="popLayout">
            <motion.span key={votes} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="tabular-nums">
              {votes}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="flex-1 space-y-1.5">
          <span className="text-[10px] uppercase tracking-[0.16em]" style={{ color: accent }}>r/dubairealestate</span>
          <Bar w="88%" o={0.5} />
          <Bar w="62%" o={0.2} />
        </div>
      </div>

      <div className="ml-6 min-h-[88px]">
        <Pop show={s >= 1} className="relative border p-3" delay={0}>
          <div className="space-y-1.5" style={{ borderColor: accent }}>
            <div className="flex items-center gap-2 text-[11px] text-[#cfc6b6]">
              <Avatar tone={4} size={18} /> <span>Helpful answer</span>
            </div>
            <Bar w="92%" o={0.4} />
            <Bar w="78%" o={0.3} />
            <Bar w="40%" o={0.2} />
          </div>
        </Pop>
      </div>

      <div className="ml-6 flex flex-wrap gap-2">
        <Pop show={s >= 2} className="rounded-full border px-3 py-1 text-[11px]">
          <span style={{ color: accent }}>Offer mentioned only where it fits</span>
        </Pop>
        <Pop show={s === 3} className="rounded-full px-3 py-1 text-[11px] font-medium text-ink" delay={0.1}>
          <span className="rounded-full px-3 py-1" style={{ background: accent }}>DM request received</span>
        </Pop>
      </div>
    </div>
  );
}

const SCENES: Record<string, (p: SceneProps) => React.ReactElement> = {
  linkedin: LinkedInScene,
  x: XScene,
  facebook: FacebookScene,
  instagram: InstagramScene,
  tiktok: TikTokScene,
  reddit: RedditScene,
};
