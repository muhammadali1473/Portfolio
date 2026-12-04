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
  CheckCheck,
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
 *   Claude  →  MCP server  →  <platform>
 *                 │
 *      what it does there   |   the DM conversation   →  leads
 *
 * One shared clock (`step`, 0–3) drives every part, so the tool name under the
 * MCP node, the scene, the DM thread and the lead counter always agree. Each
 * network has its own scene and its own DM look and motion, because the work
 * and the inbox are different on each one.
 *
 * Light stage on purpose: dark panels hid the detail. The sample conversations
 * are illustrations, labelled as such on screen.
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
    { tool: "x_send_dm", caption: "Moves interested people into a DM and keeps them as leads." },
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

/** Brand accents, picked to read on the light stage. */
const ACCENT: Record<string, string> = {
  linkedin: "#0A66C2",
  x: "#14171a",
  facebook: "#1877F2",
  instagram: "#D62976",
  tiktok: "#FE2C55",
  reddit: "#FF4500",
};

const LEAD_ICONS: Record<string, (typeof Phone)[]> = {
  linkedin: [UserCheck, MessageCircle, Phone],
  x: [MessageCircle, UserCheck, Mail],
  facebook: [Mail, MessageCircle, Phone],
  instagram: [MessageCircle, Heart, Phone],
  tiktok: [MessageCircle, UserCheck, Phone],
  reddit: [MessageCircle, Mail, UserCheck],
};

/** The DM thread for each network: who says what, and at which step. */
type Msg = { from: "claude" | "lead" | "system"; text: string };
const DM: Record<string, { title: string; sub: string; msgs: Msg[] }> = {
  linkedin: {
    title: "Sara Al Mansoori",
    sub: "LinkedIn Messaging",
    msgs: [
      { from: "claude", text: "Hi Sara, I saw your post about off-plan investing in Dubai. Would love to connect." },
      { from: "system", text: "Sara accepted your invitation" },
      { from: "claude", text: "Thanks for connecting. Are you looking at off-plan or ready homes? I can share two options that fit." },
      { from: "lead", text: "Off-plan, around 1.5M. Yes please, send them over." },
    ],
  },
  x: {
    title: "Daniel Kent",
    sub: "X Direct Message",
    msgs: [
      { from: "claude", text: "Great thread on AI agents. We built one that books viewings. Happy to share how." },
      { from: "lead", text: "Interesting! How does it handle Arabic?" },
      { from: "claude", text: "Fully bilingual. Want a two minute demo link?" },
      { from: "lead", text: "Yes please, send it." },
    ],
  },
  facebook: {
    title: "Omar Khalid",
    sub: "Messenger",
    msgs: [
      { from: "claude", text: "Hi Omar, saw your question in the group. Are you after off-plan or a ready villa?" },
      { from: "lead", text: "Ready villa, 3 bed, around Dubai Hills." },
      { from: "claude", text: "I have two that fit. Want details and a viewing?" },
      { from: "lead", text: "Yes, Saturday works for me." },
    ],
  },
  instagram: {
    title: "lina.invests",
    sub: "Instagram Direct",
    msgs: [
      { from: "claude", text: "Hey Lina, loved your comment on that reel. Is this for yourself or an investment?" },
      { from: "lead", text: "Investment. Yield matters most." },
      { from: "claude", text: "Then these two are worth a look. Sending the payment plans now." },
      { from: "lead", text: "Perfect, thank you!" },
    ],
  },
  tiktok: {
    title: "@ahmed.buys",
    sub: "TikTok Inbox",
    msgs: [
      { from: "claude", text: "Good question on pricing. I'll message you the payment plan." },
      { from: "lead", text: "Please do!" },
      { from: "claude", text: "Sent. It's a simple plan with a small first payment." },
      { from: "lead", text: "Can we speak tomorrow?" },
    ],
  },
  reddit: {
    title: "u/first_time_buyer",
    sub: "Reddit Chat",
    msgs: [
      { from: "claude", text: "Replying here first: for a first purchase I'd compare service charges before anything else." },
      { from: "lead", text: "That helps. Do you work with buyers directly?" },
      { from: "claude", text: "Yes. Sending you the details here in chat." },
      { from: "lead", text: "Got it, thanks." },
    ],
  },
};

/* ------------------------------------------------------------------------- */

function useClock(active: boolean, reduce: boolean, count = 4, ms = 3400) {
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
  const accent = ACCENT[slug] ?? "#875C2C";
  if (!plat || !script) return null;

  const Scene = SCENES[slug];
  const leads = cycle + (step === 3 ? 1 : 0);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden border border-neutral-300 bg-[#f8f4ec] p-5 shadow-[0_40px_70px_-45px_rgba(37,34,31,0.55)] sm:p-8"
      aria-label={`${plat.name} workflow: Claude calls the MCP server, which works on ${plat.name}, holds the DM conversation and captures leads`}
    >
      {/* spine: Claude → MCP → platform */}
      <div className="relative grid grid-cols-[auto_1fr_auto_1fr_auto] items-start gap-x-2 sm:gap-x-4">
        <Node label="Claude" sub="the brain">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_10px_24px_rgba(37,34,31,0.18)] ring-1 ring-black/5 sm:h-[72px] sm:w-[72px]">
            <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-9 sm:w-9" fill={`#${SA_CLAUDE.hex}`} aria-hidden>
              <path d={SA_CLAUDE.path} />
            </svg>
          </span>
        </Node>

        <Wire accent={accent} reduce={reduce} />

        <Node label="MCP server" sub="the connector">
          <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-ink shadow-[0_10px_24px_rgba(37,34,31,0.3)] sm:h-[72px] sm:w-[72px]">
            <Plug className="h-6 w-6 text-paper-2 sm:h-8 sm:w-8" strokeWidth={1.6} />
            {!reduce && (
              <motion.span
                aria-hidden
                className="absolute inset-0 rounded-2xl border-2"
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
            className="relative flex h-14 w-14 items-center justify-center rounded-2xl shadow-[0_10px_24px_rgba(37,34,31,0.3)] ring-1 ring-black/10 sm:h-[72px] sm:w-[72px]"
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
      <div className="relative mt-6 min-h-[70px] text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <code
              className="inline-block rounded-full border bg-white px-3.5 py-1 font-mono text-xs sm:text-[11px] font-medium sm:text-xs"
              style={{ borderColor: `${accent}55`, color: accent }}
            >
              {script[step].tool}()
            </code>
            <p className="mx-auto mt-2.5 max-w-xl text-[15px] leading-relaxed text-neutral-700">
              {script[step].caption}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* scene | DM */}
      <div className="relative mt-4 grid gap-4 lg:grid-cols-2">
        <Panel label="What Claude does" step={step} accent={accent}>
          <Scene s={step} accent={accent} reduce={reduce} />
        </Panel>
        <Panel label="The DM conversation" tag="Sample" step={step} accent={accent}>
          <DmThread slug={slug} step={step} accent={accent} reduce={reduce} />
        </Panel>
      </div>

      <LeadsBar slug={slug} step={step} leads={leads} accent={accent} reduce={reduce} />
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Shared pieces                                                             */
/* ------------------------------------------------------------------------- */

function Node({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex w-[78px] flex-col items-center text-center sm:w-[110px]">
      {children}
      <span className="mt-2.5 text-[12px] font-medium text-ink sm:text-sm">{label}</span>
      <span className="text-xs sm:text-[9.5px] uppercase tracking-[0.18em] text-neutral-500">{sub}</span>
    </div>
  );
}

/** Arrow with marching dashes and a dot that travels along it. */
function Wire({ accent, reduce, delay = 0 }: { accent: string; reduce: boolean; delay?: number }) {
  return (
    <div className="relative mt-[26px] h-5 w-full sm:mt-[34px]" aria-hidden>
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <line x1="0" y1="10" x2="92" y2="10" stroke={accent} strokeOpacity="0.2" strokeWidth="2" vectorEffect="non-scaling-stroke" />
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
          style={{ background: accent, boxShadow: `0 0 10px ${accent}88` }}
          animate={{ left: ["0%", "88%"], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay }}
        />
      )}
    </div>
  );
}

function Panel({
  label,
  tag,
  step,
  accent,
  children,
}: {
  label: string;
  tag?: string;
  step: number;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-[330px] flex-col border border-neutral-300 bg-white/70 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">{label}</span>
        {tag && (
          <span className="rounded-full border border-neutral-300 px-2 py-0.5 text-xs sm:text-[10px] uppercase tracking-[0.14em] text-neutral-500">
            {tag}
          </span>
        )}
      </div>
      <div className="relative flex-1">{children}</div>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-1 rounded-full transition-all duration-500"
            style={{ width: i === step ? 22 : 6, background: i === step ? accent : "rgba(37,34,31,0.18)" }}
          />
        ))}
      </div>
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
      className="inline-block shrink-0 rounded-full ring-1 ring-black/10"
      style={{ width: size, height: size, background: tones[tone % tones.length] }}
    />
  );
}

function Bar({ w, o = 0.18 }: { w: string; o?: number }) {
  return <span className="block h-1.5 rounded bg-ink" style={{ width: w, opacity: o }} />;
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

function Typing({ color }: { color: string }) {
  return (
    <span className="inline-flex h-4 items-center gap-1" aria-label="typing">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: color }}
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------------- */
/* The DM thread: each network has its own bubbles and its own entrance      */
/* ------------------------------------------------------------------------- */

/** Styling and entrance motion for each network's inbox. */
function dmStyle(slug: string) {
  switch (slug) {
    case "facebook":
      return {
        sent: { background: "linear-gradient(135deg,#3b9bff,#1877F2)", color: "#fff" },
        recv: { background: "#e6e8ec", color: "#14171a" },
        radius: "rounded-[20px]",
        enter: { initial: { opacity: 0, y: 14, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 } },
        spring: { type: "spring" as const, stiffness: 380, damping: 22 },
      };
    case "instagram":
      return {
        sent: { background: "linear-gradient(135deg,#f58529,#dd2a7b 55%,#8134af)", color: "#fff" },
        recv: { background: "#efefef", color: "#14171a" },
        radius: "rounded-[22px]",
        enter: { initial: { opacity: 0, scale: 0.6, x: 16 }, animate: { opacity: 1, scale: 1, x: 0 } },
        spring: { type: "spring" as const, stiffness: 420, damping: 16 },
      };
    case "x":
      return {
        sent: { background: "#14171a", color: "#fff" },
        recv: { background: "#eff3f4", color: "#0f1419" },
        radius: "rounded-2xl",
        enter: { initial: { opacity: 0, scale: 0.85, y: 8 }, animate: { opacity: 1, scale: 1, y: 0 } },
        spring: { type: "spring" as const, stiffness: 500, damping: 26 },
      };
    case "tiktok":
      return {
        sent: { background: "#161823", color: "#fff", boxShadow: "-3px 3px 0 #25f4ee" },
        recv: { background: "#f1f1f2", color: "#161823" },
        radius: "rounded-xl",
        enter: { initial: { opacity: 0, x: -24 }, animate: { opacity: 1, x: 0 } },
        spring: { type: "spring" as const, stiffness: 300, damping: 24 },
      };
    case "reddit":
      return {
        sent: { background: "#FF4500", color: "#fff" },
        recv: { background: "#edeff1", color: "#1a1a1b" },
        radius: "rounded-lg",
        enter: { initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0 } },
        spring: { type: "spring" as const, stiffness: 260, damping: 22 },
      };
    default:
      // LinkedIn: calm slide up, squarer corners
      return {
        sent: { background: "#0A66C2", color: "#fff" },
        recv: { background: "#edf3f8", color: "#14171a" },
        radius: "rounded-lg",
        enter: { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } },
        spring: { type: "tween" as const, duration: 0.55, ease: EASE },
      };
  }
}

/** One bubble. Claude's messages show typing dots first, then the text. */
function Bubble({
  msg,
  slug,
  reduce,
  isLatest,
}: {
  msg: Msg;
  slug: string;
  reduce: boolean;
  isLatest: boolean;
}) {
  const st = dmStyle(slug);
  const mine = msg.from === "claude";
  const [typing, setTyping] = useState(mine && isLatest && !reduce);
  useEffect(() => {
    if (!typing) return;
    const t = setTimeout(() => setTyping(false), 1100);
    return () => clearTimeout(t);
  }, [typing]);

  if (msg.from === "system") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-[#e7f3e8] px-3 py-1 text-xs sm:text-[11px] font-medium text-[#1f7a33]"
      >
        <Check size={12} /> {msg.text}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduce ? false : st.enter.initial}
      animate={st.enter.animate}
      transition={st.spring}
      className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}
    >
      {!mine && <Avatar tone={1} size={24} />}
      <div
        className={`relative max-w-[78%] px-3.5 py-2 text-[13px] leading-snug ${st.radius}`}
        style={mine ? st.sent : st.recv}
      >
        {typing ? <Typing color="rgba(255,255,255,0.9)" /> : msg.text}
        {/* instagram: a heart pops on the lead's message */}
        {slug === "instagram" && !mine && isLatest && !reduce && (
          <motion.span
            className="absolute -bottom-2.5 -right-1.5 text-[#D62976]"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Heart size={16} fill="currentColor" />
          </motion.span>
        )}
        {/* reddit: an upvote ticks on the lead's message */}
        {slug === "reddit" && !mine && isLatest && (
          <motion.span
            className="absolute -right-2 -top-2.5 flex items-center rounded-full bg-white px-1 text-xs sm:text-[10px] font-medium text-[#FF4500] shadow"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 500, damping: 14 }}
          >
            <ArrowBigUp size={12} fill="currentColor" />1
          </motion.span>
        )}
      </div>
    </motion.div>
  );
}

function DmThread({
  slug,
  step,
  accent,
  reduce,
}: {
  slug: string;
  step: number;
  accent: string;
  reduce: boolean;
}) {
  const dm = DM[slug];
  if (!dm) return null;
  const shown = dm.msgs.slice(0, step + 1);
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 border-b border-neutral-200 pb-3">
        <Avatar tone={1} size={30} />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-ink">{dm.title}</p>
          <p className="text-xs sm:text-[11px]" style={{ color: accent }}>{dm.sub}</p>
        </div>
        <span className="relative ml-auto flex h-2 w-2">
          <span className="absolute inset-0 animate-ping rounded-full bg-[#2ea043] opacity-60" />
          <span className="relative h-2 w-2 rounded-full bg-[#2ea043]" />
        </span>
      </div>

      {slug === "tiktok" && (
        <motion.div
          key="comment"
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-center gap-2 border border-neutral-200 bg-white px-3 py-2 text-[12px] text-neutral-600"
        >
          <MessageCircle size={13} style={{ color: accent }} />
          Comment: &ldquo;How much is the payment plan?&rdquo;
        </motion.div>
      )}

      <div className="mt-3 flex flex-1 flex-col justify-end gap-2.5">
        <AnimatePresence initial={false}>
          {shown.map((m, i) => (
            <Bubble key={`${slug}-${i}`} msg={m} slug={slug} reduce={reduce} isLatest={i === step} />
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex h-5 items-center justify-end gap-1 text-xs sm:text-[11px] text-neutral-500">
        {step === 3 && slug === "facebook" && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1">
            <Avatar tone={2} size={12} /> Seen
          </motion.span>
        )}
        {step === 3 && slug !== "facebook" && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1" style={{ color: accent }}>
            <CheckCheck size={13} /> Delivered
          </motion.span>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Leads bar                                                                 */
/* ------------------------------------------------------------------------- */

function LeadsBar({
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
    <div className="relative mt-4 grid items-center gap-4 border border-neutral-300 bg-white/70 p-4 sm:grid-cols-[auto_1fr_auto]">
      <div className="flex items-center gap-3">
        <motion.span
          className="flex h-11 w-11 items-center justify-center rounded-full text-white"
          style={{ background: accent }}
          animate={reduce || !hot ? { rotate: 0 } : { rotate: [0, -18, 14, -12, 8, 0] }}
          transition={{ duration: 0.7 }}
          key={`ring-${leads}-${hot}`}
        >
          <Phone size={18} />
        </motion.span>
        <div>
          <p className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">Leads</p>
          <p className="flex items-center gap-1.5 text-[12px] text-neutral-700">
            <Check size={13} style={{ color: accent }} /> Saved to your CRM
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {icons.map((Icon, i) => {
          const lit = hot || i < step;
          return (
            <motion.div
              key={i}
              className="flex items-center gap-2 border px-2.5 py-2"
              animate={{ opacity: lit ? 1 : 0.4, borderColor: lit ? accent : "rgba(37,34,31,0.14)", backgroundColor: lit ? `${accent}12` : "rgba(255,255,255,0.5)" }}
              transition={{ duration: 0.5 }}
            >
              <Avatar tone={i + 1} size={24} />
              <div className="hidden min-w-0 flex-1 space-y-1 sm:block">
                <Bar w="70%" o={0.4} />
                <Bar w="45%" o={0.16} />
              </div>
              <span className="ml-auto" style={{ color: lit ? accent : "#a39a8b" }}>
                <Icon size={16} />
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-baseline gap-2 sm:justify-end">
        <AnimatePresence mode="wait">
          <motion.span
            key={leads}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl font-light tabular-nums text-ink"
          >
            {leads}
          </motion.span>
        </AnimatePresence>
        <span className="text-xs sm:text-[11px] uppercase tracking-[0.18em] text-neutral-500">captured</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Scenes: what Claude does on each network (one per network)                */
/* ------------------------------------------------------------------------- */

type SceneProps = { s: number; accent: string; reduce: boolean };

const card = "border border-neutral-300 bg-white p-3";

/** LinkedIn: a connection pipeline. Prospects are scored, one gets a note,
 *  accepts, then is messaged. */
function LinkedInScene({ s, accent, reduce }: SceneProps) {
  const people = [
    { n: "62%", h: "44%", score: "9/10" },
    { n: "48%", h: "60%", score: "7/10" },
    { n: "56%", h: "38%", score: "6/10" },
  ];
  const status = ["Scoring", "Note sent", "Connected", "Messaged"][s];
  return (
    <div className="relative space-y-2.5">
      {s === 0 && !reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-x-0 z-10 h-10"
          style={{ background: `linear-gradient(transparent, ${accent}33, transparent)` }}
          initial={{ top: "-10%" }}
          animate={{ top: "85%" }}
          transition={{ duration: 2.2, ease: "easeInOut" }}
        />
      )}
      {people.map((p, i) => (
        <motion.div
          key={i}
          className={`flex items-center gap-3 ${card}`}
          animate={{ opacity: s > 0 && i > 0 ? 0.4 : 1, borderColor: i === 0 && s > 0 ? accent : "#c9bfab" }}
          transition={{ duration: 0.5 }}
        >
          <Avatar tone={i} size={38} />
          <div className="min-w-0 flex-1 space-y-1.5">
            <Bar w={p.n} o={0.5} />
            <Bar w={p.h} o={0.18} />
          </div>
          <AnimatePresence mode="wait">
            <motion.span
              key={i === 0 ? status : p.score}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs sm:text-[11px] font-medium"
              style={{ background: `${accent}18`, color: accent }}
            >
              {i === 0 && s === 2 && <Check size={12} />}
              {i === 0 ? status : p.score}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

/** X: trends, a thread building line by line, replies, ticking numbers. */
function XScene({ s, accent, reduce }: SceneProps) {
  const tags = ["#AI", "#MCP", "#Dubai"];
  const likes = [0, 4, 18, 41][s];
  const follows = [0, 0, 3, 9][s];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <motion.span
            key={t}
            className="flex items-center gap-1 rounded-full border bg-white px-2.5 py-1 text-xs sm:text-[11px]"
            style={{ borderColor: s === 0 ? accent : "#c9bfab", color: s === 0 ? accent : "#7d7568" }}
            animate={s === 0 && !reduce ? { y: [0, -3, 0] } : { y: 0 }}
            transition={{ duration: 0.9, delay: i * 0.15, repeat: s === 0 ? Infinity : 0 }}
          >
            <TrendingUp size={11} /> {t}
          </motion.span>
        ))}
      </div>

      <div className="relative space-y-2.5 pl-5">
        <motion.span
          aria-hidden
          className="absolute left-[7px] top-2 w-px origin-top bg-neutral-400"
          style={{ height: "calc(100% - 20px)" }}
          animate={{ scaleY: s >= 1 ? 1 : 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`relative ${card} !p-2.5`}
            initial={false}
            animate={{ opacity: s >= 1 ? 1 : 0.2, x: s >= 1 ? 0 : -10 }}
            transition={{ duration: 0.5, delay: s === 1 ? i * 0.3 : 0 }}
          >
            <span className="absolute -left-[19px] top-3.5 h-2 w-2 rounded-full bg-ink" />
            <Bar w={["90%", "75%", "55%"][i]} o={0.45} />
            <div className="mt-1.5"><Bar w={["60%", "80%", "35%"][i]} o={0.18} /></div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-5 text-[12px] text-neutral-700">
        <Counter icon={<Heart size={13} />} value={likes} accent={accent} />
        <Counter icon={<Repeat2 size={13} />} value={Math.round(likes / 3)} accent={accent} />
        <Counter icon={<Users size={13} />} value={`+${follows}`} accent={accent} />
        <Pop show={s >= 2} className="ml-auto flex items-center gap-1 text-xs sm:text-[11px]">
          <MessageCircle size={12} style={{ color: accent }} /> 2 replies
        </Pop>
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

/** Facebook: inside a group. A member asks, Claude answers, a like lands. */
function FacebookScene({ s, accent }: SceneProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[12px] text-neutral-700">
          <Users size={15} style={{ color: accent }} /> Property buyers group
        </div>
        <div className="flex -space-x-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <Avatar key={i} tone={i} size={22} />
          ))}
        </div>
      </div>

      <div className="flex max-w-[85%] items-start gap-2">
        <Avatar tone={2} size={30} />
        <div className={`relative ${card}`}>
          <p className="text-[12px] text-ink">Anyone know a good off-plan option?</p>
          <AnimatePresence>
            {s >= 2 && (
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 14 }}
                className="absolute -bottom-2.5 right-2 flex items-center gap-1 rounded-full px-1.5 py-0.5 text-xs sm:text-[10px] text-white"
                style={{ background: accent }}
              >
                <Heart size={10} fill="currentColor" /> 1
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="ml-10 min-h-[64px]">
        <Pop show={s >= 1} className="flex max-w-[85%] items-start gap-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/10">
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={`#${SA_CLAUDE.hex}`} aria-hidden><path d={SA_CLAUDE.path} /></svg>
          </span>
          <div className="border px-3 py-2.5" style={{ borderColor: `${accent}55`, background: `${accent}10` }}>
            {s === 1 ? <Typing color={accent} /> : (
              <div className="space-y-1.5"><Bar w="170px" o={0.5} /><Bar w="120px" o={0.28} /></div>
            )}
          </div>
        </Pop>
      </div>

      <Pop show={s === 3} className="flex items-center gap-2 text-[12px]">
        <span className="flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium text-white" style={{ background: accent }}>
          <Mail size={13} /> Enquiry sent to your inbox
        </span>
      </Pop>
    </div>
  );
}

/** Instagram: a reel with hearts floating up, then a comment and a private chat. */
function InstagramScene({ s, accent, reduce }: SceneProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-[130px_1fr]">
      <div className="relative mx-auto h-[190px] w-[112px] overflow-hidden rounded-2xl border border-neutral-300 bg-gradient-to-b from-[#f7c8a1] via-[#e98aa8] to-[#8e5ac2]">
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70"><Play size={15} className="text-ink" fill="currentColor" /></span>
        </span>
        {!reduce &&
          [0, 1, 2, 3].map((i) => (
            <motion.span
              key={i}
              className="absolute bottom-3 text-white"
              style={{ right: 8 + (i % 2) * 14 }}
              animate={{ y: [0, -120], opacity: [0, 1, 0], x: [0, i % 2 ? 8 : -8] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
            >
              <Heart size={14} fill="currentColor" />
            </motion.span>
          ))}
      </div>

      <div className="flex flex-col justify-center gap-3">
        <Pop show={s >= 1} className={`flex items-center gap-2.5 ${card}`}>
          <Avatar tone={4} size={26} />
          <div className="flex-1 space-y-1.5"><Bar w="85%" o={0.45} /><Bar w="50%" o={0.18} /></div>
          <MessageCircle size={14} style={{ color: accent }} />
        </Pop>
        <Pop show={s >= 2} className={`flex items-center gap-2.5 ${card}`} delay={0.05}>
          <span className="flex w-full items-center gap-2.5" style={{ color: accent }}>
            <motion.span animate={reduce ? undefined : { x: [0, 6, 0] }} transition={{ duration: 1.2, repeat: Infinity }}>
              <Send size={15} />
            </motion.span>
            <span className="text-[12px] text-ink">Private chat opened</span>
          </span>
        </Pop>
        <Pop show={s === 3} className="flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium text-white">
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
    <div className="grid gap-4 sm:grid-cols-[150px_1fr]">
      <div className="relative mx-auto h-[210px] w-[124px] overflow-hidden rounded-[22px] border-2 border-ink bg-white">
        <div className="absolute inset-x-0 top-0 flex h-[84px] items-center justify-center bg-ink">
          <Play size={20} className="text-white/90" fill="currentColor" />
        </div>
        <div className="absolute inset-x-0 bottom-0 top-[84px] overflow-hidden bg-white p-2">
          <motion.div
            animate={reduce ? undefined : { y: [0, -150] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="space-y-2"
          >
            {[...rows, ...rows].map((r, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded px-1 py-0.5"
                style={{ outline: r === 3 && s >= 1 && s <= 2 ? `1px solid ${accent}` : "none", background: r === 3 && s >= 1 && s <= 2 ? `${accent}18` : "transparent" }}
              >
                <Avatar tone={r} size={14} />
                <div className="flex-1"><Bar w={`${55 + ((r * 9) % 35)}%`} o={0.4} /></div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3">
        <Pop show={s >= 1} className="border bg-white p-3" >
          <div className="flex items-center gap-2.5" style={{ color: accent }}>
            <UserCheck size={15} />
            <span className="text-[12px] text-ink">Intent picked out: asked about price</span>
          </div>
        </Pop>
        <Pop show={s >= 2} className={`flex items-center gap-2.5 ${card}`} delay={0.05}>
          <Avatar tone={3} size={24} />
          <div className="flex-1 space-y-1.5"><Bar w="75%" o={0.45} /><Bar w="40%" o={0.18} /></div>
          <MessageCircle size={14} style={{ color: accent }} />
        </Pop>
        <Pop show={s === 3} className={`flex items-center gap-2.5 ${card}`}>
          <div className="flex items-center gap-2.5" style={{ color: accent }}>
            <Send size={15} />
            <span className="text-[12px] text-ink">Comment turned into a DM</span>
          </div>
        </Pop>
      </div>
    </div>
  );
}

/** Reddit: a thread with an upvote column. A helpful answer, then votes climb. */
function RedditScene({ s, accent }: SceneProps) {
  const votes = [3, 3, 14, 27][s];
  return (
    <div className="space-y-3">
      <div className={`flex gap-3 ${card}`}>
        <div className="flex flex-col items-center text-[12px] text-neutral-700">
          <ArrowBigUp size={20} style={{ color: s >= 2 ? accent : "#a39a8b" }} fill={s >= 2 ? accent : "none"} />
          <AnimatePresence mode="popLayout">
            <motion.span key={votes} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} className="tabular-nums">
              {votes}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="flex-1 space-y-1.5">
          <span className="text-xs sm:text-[10px] uppercase tracking-[0.16em]" style={{ color: accent }}>r/dubairealestate</span>
          <Bar w="88%" o={0.5} />
          <Bar w="62%" o={0.18} />
        </div>
      </div>

      <div className="ml-6 min-h-[88px]">
        <Pop show={s >= 1} className="border bg-white p-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs sm:text-[11px] text-neutral-600">
              <Avatar tone={4} size={18} /> <span>Helpful answer</span>
            </div>
            <Bar w="92%" o={0.4} />
            <Bar w="78%" o={0.28} />
            <Bar w="40%" o={0.16} />
          </div>
        </Pop>
      </div>

      <div className="ml-6 flex flex-wrap gap-2">
        <Pop show={s >= 2} className="rounded-full border bg-white px-3 py-1 text-xs sm:text-[11px]">
          <span style={{ color: accent }}>Offer mentioned only where it fits</span>
        </Pop>
        <Pop show={s === 3} className="text-xs sm:text-[11px] font-medium text-white" delay={0.1}>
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
