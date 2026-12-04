import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";
import { CloudBackdrop } from "@/components/portfolio/parts";
import { CookieSettingsButton } from "@/components/shared/CookieConsent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Muhammad Ali collects, uses, and protects data submitted through this portfolio site.",
};

export default function PrivacyPage() {
  return (
    <section className="relative py-16 font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
        >
          <ArrowLeft size={14} aria-hidden /> Back home
        </Link>
        <h1 className="mt-8 text-balance text-[clamp(32px,5vw,60px)] font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Last updated: December 4, 2026
        </p>

        <div className="mt-10 max-w-none text-[15px] leading-relaxed text-neutral-700">
          <h2 className="text-2xl font-light tracking-[-0.01em] text-ink">What I collect</h2>
          <p className="mt-2 text-neutral-600">
            This site is a personal portfolio. The personal data you give me
            directly is what you submit through the contact form (name, email,
            company, project type, message) or through the AI chat demos (your
            messages). The site also collects anonymous usage data
            automatically through Google Analytics, described below.
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">How I use it</h2>
          <p className="mt-2 text-neutral-600">
            Contact-form submissions are delivered to my inbox via Resend so I
            can reply. AI chat messages are sent to Groq to generate a response
            and are not persisted. These services process your data only to send
            the email or produce the reply. I do not sell it or use it for
            advertising.
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">Cookies &amp; analytics</h2>
          <p className="mt-2 text-neutral-600">
            This site can use Google Analytics 4 and Google Tag Manager, both
            provided by Google, to understand how visitors use it: which pages
            are viewed, roughly where visitors are located, what device and
            browser they use, and how they arrived. They set cookies in your
            browser and send this usage data to Google. I use the results only
            to understand and improve the site, not to identify you.
          </p>
          <p className="mt-3 text-neutral-600">
            These tools are off by default. They load only after you click{" "}
            <strong className="font-medium text-ink">Accept</strong> on the
            cookie banner, and only on the live site. If you decline, or the
            banner is ignored, no analytics cookies are set. If your browser
            sends a Global Privacy Control signal, I treat it as a decline. Your
            choice is remembered for six months and you can change it at any
            time:{" "}
            <CookieSettingsButton className="text-foreground underline underline-offset-4" />
            . Choosing Decline also removes any analytics cookies already set.
          </p>
          <p className="mt-3 text-neutral-600">
            You can also block cookies in your browser, use a content blocker,
            or install the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline"
            >
              Google Analytics opt-out add-on
            </a>
            . Google&apos;s own handling of this data is described in its{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline"
            >
              privacy policy
            </a>
            . The only other thing this site stores in your browser is your cookie
            choice. I do not use fingerprinting.
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">Your rights</h2>
          <p className="mt-2 text-neutral-600">
            You can request deletion of any contact-form data I hold by emailing{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-foreground underline"
            >
              {site.email}
            </a>
            . Data is retained only for the lifetime of our conversation.
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">Contact</h2>
          <p className="mt-2 text-neutral-600">
            Questions? Reach me at{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-foreground underline"
            >
              {site.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
