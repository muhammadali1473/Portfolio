"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { EASE } from "@/components/portfolio/motion";

/**
 * Cookie consent for analytics.
 *
 * Google Analytics and Tag Manager are NOT loaded until the visitor clicks
 * Accept. Declining (or a browser that sends Global Privacy Control) keeps them
 * off, and switching to Decline removes any analytics cookies already set. The
 * choice is remembered for six months, then asked again. "Cookie settings" in
 * the footer (see CookieSettingsButton) reopens the banner.
 *
 * The banner shows wherever an analytics ID is configured, so it can be checked
 * in development; the scripts themselves only load when `load` is true
 * (production builds).
 */

const KEY = "analytics-consent";
const OPEN_EVENT = "open-cookie-settings";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180;

type Choice = "granted" | "denied";

function readChoice(): Choice | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v: string; t: number };
    if (Date.now() - t > MAX_AGE_MS) return null;
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function writeChoice(v: Choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() }));
  } catch {
    // Storage blocked (private mode): the choice simply lasts for this page view.
  }
}

/** Removes Google Analytics cookies from this host and its parent domain. */
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const parts = host.split(".");
  const domains = new Set<string>([host, `.${host}`]);
  if (parts.length > 2) domains.add(`.${parts.slice(-2).join(".")}`);
  const expired = "Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat)/.test(name)) return;
    document.cookie = `${name}=; expires=${expired}; path=/`;
    domains.forEach((d) => {
      document.cookie = `${name}=; expires=${expired}; path=/; domain=${d}`;
    });
  });
}

function setDisabled(gaId: string | undefined, disabled: boolean) {
  if (!gaId) return;
  (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`] = disabled;
}

export function CookieConsent({
  gtmId,
  gaId,
  load,
}: {
  gtmId?: string;
  gaId?: string;
  /** True in production builds: the only place the scripts really load. */
  load: boolean;
}) {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readChoice();
    const gpc = (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    if (stored === null && gpc) {
      // The browser already says "do not track me": respect it without asking.
      writeChoice("denied");
      setChoice("denied");
    } else {
      setChoice(stored);
      setOpen(stored === null);
    }
    setReady(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const decide = useCallback(
    (v: Choice) => {
      writeChoice(v);
      setChoice(v);
      setOpen(false);
      if (v === "denied") {
        clearAnalyticsCookies();
        setDisabled(gaId, true);
      } else {
        setDisabled(gaId, false);
      }
    },
    [gaId],
  );

  if (!gtmId && !gaId) return null;

  return (
    <>
      {ready && load && choice === "granted" && (
        <>
          {gtmId && <GoogleTagManager gtmId={gtmId} />}
          {gaId && <GoogleAnalytics gaId={gaId} />}
        </>
      )}

      <AnimatePresence>
        {ready && open && (
          <motion.div
            role="dialog"
            aria-label="Cookie consent"
            aria-describedby="cookie-consent-text"
            initial={reduce ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="fixed inset-x-0 bottom-0 z-[70] border-t border-neutral-300 bg-paper-2/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-[0_-20px_40px_-30px_rgba(37,34,31,0.5)] backdrop-blur-md sm:px-6"
          >
            <div className="mx-auto flex max-w-[1220px] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <p
                id="cookie-consent-text"
                className="max-w-2xl text-[14px] leading-relaxed text-neutral-700"
              >
                I use Google Analytics to see which pages people visit. It sets
                cookies only if you accept, and nothing is loaded if you decline.{" "}
                <Link
                  href="/privacy"
                  className="whitespace-nowrap text-ink underline underline-offset-4"
                >
                  Privacy policy
                </Link>
              </p>
              <div className="flex shrink-0 gap-3">
                <button
                  type="button"
                  onClick={() => decide("denied")}
                  className="min-h-[44px] flex-1 border border-ink px-6 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-ink hover:text-paper-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-2 sm:flex-none"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={() => decide("granted")}
                  className="min-h-[44px] flex-1 border border-ink bg-ink px-6 text-xs font-medium uppercase tracking-[0.2em] text-paper-2 transition-colors hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper-2 sm:flex-none"
                >
                  Accept
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** A link-style button that reopens the banner so a visitor can change their mind. */
export function CookieSettingsButton({
  className,
  children = "Cookie settings",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
      className={className}
    >
      {children}
    </button>
  );
}
