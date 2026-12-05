"use client";

import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  XIcon,
  UpworkIcon,
} from "@/components/shared/SocialIcons";
import { CLIENT_DELIVERABLES, FEATURED_PROJECTS, SERVICES } from "@/lib/constants";
import { site } from "@/lib/site";
import { Reveal, EASE } from "@/components/portfolio/motion";
import { CookieSettingsButton } from "@/components/shared/CookieConsent";

/**
 * Building blocks for the "signature" design, taken from the LinkedIn banner:
 * greige stone ground, soft brush streaks, a faded ghost portrait, the cut-out
 * portrait and a brush-script name. Subpages reuse CloudBackdrop / PageCard /
 * AvailablePill / DarkButton / MiniFooter so the whole site shares one look.
 */

const MotionLink = motion(Link);

export const WORK_COUNT = FEATURED_PROJECTS.length;
export const SERVICE_COUNT = SERVICES.length;

/* --------------------------------------------------------------------------- */
/* Page wrapper + backdrop (kept under their old names for the subpages)        */
/* --------------------------------------------------------------------------- */

/** Plain content wrapper: the stone page is the surface, there is no card. */
export function PageCard({ children }: { children: React.ReactNode }) {
  return <div className="relative">{children}</div>;
}

/** Fixed stone ground with two faint brush streaks, behind every page. */
export function CloudBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-paper"
    >
      <BrushDefs />
      <svg
        className="absolute -left-[10%] top-0 h-[85%] w-[70%] opacity-60"
        viewBox="0 0 700 700"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 560 L 300 90 L 520 120 L 170 660 Z"
          fill="#D8CEB9"
          filter="url(#brush-rough)"
        />
      </svg>
      <svg
        className="absolute -right-[8%] top-[6%] h-[45%] w-[40%] opacity-40"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
      >
        <path
          d="M40 30 L 420 10 L 390 280 L 90 250 Z"
          fill="#CFC4AD"
          filter="url(#brush-rough)"
        />
      </svg>
    </div>
  );
}

/** Dry-brush edge filter shared by every streak on the page. */
function BrushDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      <defs>
        <filter id="brush-rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.18"
            numOctaves="3"
            seed="4"
            result="n"
          />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="46" />
        </filter>
      </defs>
    </svg>
  );
}

/* --------------------------------------------------------------------------- */
/* Shared bits                                                                 */
/* --------------------------------------------------------------------------- */

export function AvailablePill({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-600 ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-ink opacity-30" />
        <span className="relative h-2 w-2 rounded-full bg-ink" />
      </span>
      Available for New Project
    </span>
  );
}

/** Solid ink button; the padding widens on hover, like a pen pressing in. */
export function DarkButton({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap bg-ink px-8 py-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.24em] text-paper-2 transition-[padding,background-color] duration-500 hover:bg-black hover:px-10 ${className}`;
  const inner = (
    <>
      {children}
      <ArrowUpRight
        size={14}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </>
  );
  return external ? (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cls}
      whileTap={{ scale: 0.97 }}
    >
      {inner}
    </motion.a>
  ) : (
    <MotionLink href={href} className={cls} whileTap={{ scale: 0.97 }}>
      {inner}
    </MotionLink>
  );
}

/** Small underlined text link, used as the quiet secondary action. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="border-b border-ink pb-1.5 text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-opacity hover:opacity-60"
    >
      {children}
    </a>
  );
}

/** Section label: a hairline and a wide-set caption. */
export function SectionLabel({
  children,
  dark = false,
  center = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.3em] ${
        center ? "justify-center" : ""
      } ${dark ? "text-[#a79e8f]" : "text-neutral-500"}`}
    >
      <span
        className={`h-px w-11 ${dark ? "bg-[#a79e8f]" : "bg-neutral-500"}`}
      />
      {children}
    </p>
  );
}

/* --------------------------------------------------------------------------- */
/* Top navigation                                                              */
/* --------------------------------------------------------------------------- */

const NAV = [
  { label: "Work", meta: `[${WORK_COUNT}]`, href: "#work" },
  { label: "Service", meta: `[${SERVICE_COUNT}]`, href: "#service" },
  { label: "Experience", meta: "[4y+]", href: "#experience" },
  { label: "Contact", meta: "", href: "#contact" },
];

export function PortfolioNav() {
  // Transparent over the hero so the brush streaks run underneath; gains a
  // paper background once the page scrolls so links stay readable.
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setStuck(y > 40);
      // Slide away while reading down the page, come back on any scroll up.
      if (y > last + 6 && y > 320) setHidden(true);
      else if (y < last - 6) setHidden(false);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  // Escape closes the phone menu; so does growing past the md breakpoint.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: hidden && !open ? "-110%" : 0 }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`sticky top-0 z-40 -mx-4 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-4 transition-[background-color,border-color,backdrop-filter] duration-500 sm:-mx-6 sm:px-6 sm:py-5 ${
        stuck || open
          ? "border-b border-neutral-300/70 bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="whitespace-nowrap font-script text-[24px] leading-none text-ink sm:hidden">
          Muhammad Ali
        </span>
        <AvailablePill className="hidden sm:inline-flex" />
        <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              className="group relative inline-flex items-center gap-1.5 pb-1.5 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink"
            >
              {n.label}
              {n.meta && <span className="text-xs sm:text-[10px] text-neutral-500">{n.meta}</span>}
              <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 whitespace-nowrap bg-ink px-3.5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-paper-2 transition-colors hover:bg-black sm:px-6 sm:py-4 sm:text-[11px] sm:tracking-[0.24em]"
          >
            Book a free call
            <ArrowUpRight
              size={14}
              className="hidden transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
            />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink text-ink transition-colors hover:bg-ink hover:text-paper-2 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="mt-4 border-t border-neutral-300">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.4, ease: EASE }}
                  className="border-b border-neutral-300"
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-[15px] font-medium uppercase tracking-[0.2em] text-ink"
                  >
                    {n.label}
                    {n.meta && <span className="text-xs sm:text-[11px] text-neutral-500">{n.meta}</span>}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

/* --------------------------------------------------------------------------- */
/* Hero (the banner, animated)                                                 */
/* --------------------------------------------------------------------------- */

const SOCIALS = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "X", href: site.x, Icon: XIcon },
  { label: "Upwork", href: site.upwork, Icon: UpworkIcon },
];

export function PortfolioHero() {
  const reduce = useReducedMotion();
  // Pointer position across the hero, -0.5 to 0.5. The cut-out and the ghost
  // portrait move in opposite directions, which gives the layers depth.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 20 });
  const sy = useSpring(py, { stiffness: 90, damping: 20 });
  const mainX = useTransform(sx, (v) => v * -16);
  const mainY = useTransform(sy, (v) => v * -8);
  const ghostX = useTransform(sx, (v) => v * 22);
  const ghostY = useTransform(sy, (v) => v * 10);

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <section
      id="top"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative grid min-h-0 items-center lg:min-h-[640px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]"
    >
      {/* Brush streaks sweep in from the left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 bottom-0 -left-[10vw] -right-[10vw] overflow-hidden"
      >
        <BrushDefs />
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.6, delay: 0.05, ease: [0.65, 0, 0.25, 1] }}
        >
          <path
            d="M-40 520 L 330 90 L 560 120 L 190 640 Z"
            fill="#D8CEB9"
            opacity={0.75}
            filter="url(#brush-rough)"
          />
        </motion.svg>
        <motion.svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 700"
          preserveAspectRatio="none"
          initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.9, delay: 0.3, ease: [0.65, 0, 0.25, 1] }}
        >
          <path
            d="M880 40 L 1260 20 L 1230 360 L 930 330 Z"
            fill="#CFC4AD"
            opacity={0.45}
            filter="url(#brush-rough)"
          />
        </motion.svg>
      </div>

      {/* Ghost portrait, mirrored and faded, as on the banner. Fixed to the
          viewport (like CloudBackdrop) so it stays put while the page scrolls. */}
      <motion.div
        aria-hidden
        style={{ x: ghostX, y: ghostY }}
        className="pointer-events-none fixed bottom-0 -left-[18vw] -z-10 h-[62vh] sm:-left-[8vw] sm:h-[72vh] lg:left-[max(0px,calc(50vw-610px-4vw))] lg:h-[min(88vh,680px)]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, x: -40 }}
          animate={{ opacity: 0.2, x: 0 }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE }}
          className="h-full"
        >
          <Image
            src="/hero-cutout.webp"
            alt=""
            sizes="(min-width: 1024px) 620px, 1px"
            width={900}
            height={945}
            className="h-full w-auto max-w-none -scale-x-100 mix-blend-multiply grayscale contrast-[.9] [-webkit-mask-image:linear-gradient(to_bottom,#000_70%,transparent)] [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
          />
        </motion.div>
      </motion.div>

      {/* Cut-out portrait */}
      <motion.div
        style={{ x: mainX, y: mainY }}
        className="relative z-10 order-2 mx-auto flex w-[min(88%,470px)] items-end self-end lg:order-none lg:ml-[2%] lg:w-[min(88%,440px)] lg:justify-self-center xl:ml-[6%] xl:w-[min(100%,520px)]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
          className="w-full"
        >
          <Image
            src="/hero-cutout.webp"
            alt="Muhammad Ali"
            width={900}
            height={945}
            priority
            sizes="(min-width: 1024px) 520px, 90vw"
            className="h-auto w-full [-webkit-mask-image:linear-gradient(to_bottom,#000_82%,transparent)] [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
          />
        </motion.div>
      </motion.div>

      {/* Signature + role + contact */}
      <div className="relative z-20 order-1 pb-3 pt-4 lg:order-none lg:py-6">
        {/* The name is "written" left to right with a clip reveal */}
        <motion.h1
          initial={reduce ? false : { clipPath: "inset(-10% 100% -10% -6%)" }}
          animate={{ clipPath: "inset(-10% -5% -10% -6%)" }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.55, 0, 0.2, 1] }}
          className="select-none whitespace-nowrap py-[0.06em] pb-[0.1em] pr-[0.1em] font-script text-[clamp(56px,13.5vw,112px)] lg:text-[clamp(56px,7.6vw,118px)] font-normal leading-[0.95] text-ink max-[420px]:whitespace-normal"
        >
          Muhammad Ali
        </motion.h1>

        <motion.div
          initial={reduce ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: EASE }}
          className="mb-5 mt-1.5 h-px origin-left bg-ink"
        />

        {/* Hero copy: say who it is for and what they get */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7, ease: EASE }}
          className="max-w-md"
        >
          <h2 className="text-2xl font-light leading-snug tracking-[-0.01em] text-ink sm:text-[26px]">
            I build AI chatbots, automations and websites that bring in clients.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
            For real estate and service businesses: chatbots that answer from
            your own documents, follow-ups that run on their own, and sites
            people can find on Google and in AI answers.
          </p>
          <DarkButton href="/contact" className="mt-6">
            Book a free call
          </DarkButton>
        </motion.div>

        <motion.ul
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 2 } } }}
          className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1 sm:mt-8 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2"
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <motion.li
              key={label}
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
              }}
            >
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 border-b border-transparent pb-1 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-paper-2 transition-transform duration-500 group-hover:-rotate-[8deg] group-hover:scale-110">
                  <Icon size={13} />
                </span>
                {label}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/** Section heading with a small script count, e.g. "SERVICE ⁶". */
export function SectionTitle({
  children,
  count,
  dark = false,
}: {
  children: React.ReactNode;
  count?: number;
  dark?: boolean;
}) {
  return (
    <h2
      className={`flex items-start gap-2 text-[clamp(30px,4.4vw,58px)] font-light uppercase leading-[1.1] tracking-[-0.01em] ${
        dark ? "text-paper-2" : "text-ink"
      }`}
    >
      {children}
      {count !== undefined && (
        <span
          aria-hidden
          className={`mt-[0.1em] font-script text-[0.5em] normal-case leading-none ${
            dark ? "text-[#a79e8f]" : "text-neutral-500"
          }`}
        >
          {count}
        </span>
      )}
    </h2>
  );
}

/* --------------------------------------------------------------------------- */
/* Proof strip: the live client sites, named                                    */
/* --------------------------------------------------------------------------- */

const CLIENT_NAMES = CLIENT_DELIVERABLES.filter((p) => p.demoUrl).map((p) => ({
  name: (p.client ?? p.title).split("(")[0].split("/")[0].trim(),
  href: p.demoUrl as string,
}));

export function ClientStrip() {
  if (CLIENT_NAMES.length === 0) return null;
  return (
    <Reveal>
      <div className="flex flex-col gap-4 border-y border-neutral-300 py-6 sm:flex-row sm:items-center sm:gap-10">
        <p className="shrink-0 text-xs sm:text-[11px] font-medium uppercase tracking-[0.28em] text-neutral-500">
          Live client sites
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {CLIENT_NAMES.map((c) => (
            <li key={c.name}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-light tracking-[-0.005em] text-ink transition-opacity hover:opacity-60"
              >
                {c.name}
                <ArrowUpRight
                  size={13}
                  className="text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

/* --------------------------------------------------------------------------- */
/* Services (editorial rows)                                                   */
/* --------------------------------------------------------------------------- */

export function ServiceList() {
  return (
    <section id="service" className="relative py-20 sm:py-28">
      <Reveal>
        <SectionTitle count={SERVICE_COUNT}>Service</SectionTitle>
      </Reveal>

      <div className="mt-12 border-t border-neutral-300">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
            className="border-b border-neutral-300"
          >
            <Link
              href="#contact"
              className="group relative grid grid-cols-[44px_1fr_auto] items-center gap-4 py-7 sm:grid-cols-[70px_1fr_auto_auto] sm:gap-6"
            >
              <span className="font-script text-[26px] leading-none text-neutral-500">
                {toRoman(i + 1)}
              </span>
              <div className="min-w-0">
                <h3 className="text-[clamp(20px,2.6vw,34px)] font-light tracking-[-0.01em] text-ink transition-[padding] duration-500 ease-out group-hover:pl-3">
                  {s.title}
                </h3>
                <p className="mt-1 max-h-0 max-w-[58ch] overflow-hidden text-sm text-neutral-600 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:pl-3 group-hover:opacity-100 [@media(hover:none)]:mt-2 [@media(hover:none)]:max-h-24 [@media(hover:none)]:opacity-100">
                  {s.description}
                </p>
              </div>
              {s.image && (
                <div
                  className="hidden h-16 w-28 shrink-0 bg-neutral-200 bg-cover bg-center grayscale transition-all duration-500 group-hover:grayscale-0 sm:block"
                  style={{ backgroundImage: `url(${s.image})` }}
                />
              )}
              <ArrowUpRight
                size={24}
                strokeWidth={1.3}
                className="shrink-0 text-neutral-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function toRoman(n: number) {
  const map = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
  return map[n] ?? String(n);
}

/* --------------------------------------------------------------------------- */
/* Contact CTA + footer                                                        */
/* --------------------------------------------------------------------------- */

export function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative flex flex-col items-center py-24 text-center sm:py-36"
    >
      <Reveal>
        <AvailablePill />
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-6 max-w-[16ch] text-balance text-[clamp(36px,6vw,80px)] font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink">
          Have a project in mind?
        </h2>
      </Reveal>
      <Reveal delay={0.16}>
        <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-600">
          Together, we can build something clear and impactful. Let&apos;s
          collaborate to bring your idea to life in a way that actually converts.
        </p>
      </Reveal>
      <Reveal delay={0.24}>
        <DarkButton href="/contact" className="mt-8 px-10 py-5">
          Book a free call
        </DarkButton>
      </Reveal>
    </section>
  );
}

export function MiniFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-col items-center justify-between gap-4 border-t border-neutral-300 py-6 text-xs sm:text-[11px] uppercase tracking-[0.18em] text-neutral-500 sm:flex-row">
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
        <span>
          © {year} {site.name}
        </span>
        <CookieSettingsButton className="min-h-[44px] underline-offset-4 transition-colors hover:text-ink hover:underline" />
        <Link
          href="/privacy"
          className="inline-flex min-h-[44px] items-center underline-offset-4 transition-colors hover:text-ink hover:underline"
        >
          Privacy
        </Link>
      </div>
      <div className="flex items-center gap-5">
        {SOCIALS.map((s) => (
          <motion.a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            className="flex h-11 w-11 items-center justify-center text-neutral-500 transition-colors hover:text-ink"
            aria-label={s.label}
          >
            <s.Icon size={16} />
          </motion.a>
        ))}
      </div>
    </footer>
  );
}
