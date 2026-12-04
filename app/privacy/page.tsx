import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";
import { CloudBackdrop } from "@/components/portfolio/parts";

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
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
        >
          <ArrowLeft size={14} aria-hidden /> Back home
        </Link>
        <h1 className="mt-8 text-balance text-[clamp(32px,5vw,60px)] font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>

        <div className="mt-10 max-w-none text-[15px] leading-relaxed text-neutral-700">
          <h2 className="text-2xl font-light tracking-[-0.01em] text-ink">What I collect</h2>
          <p className="mt-2 text-neutral-600">
            This site is a personal portfolio. The only data collected is what you
            voluntarily submit through the contact form (name, email, company,
            project type, message) or through the AI chat demos (your
            messages).
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">How I use it</h2>
          <p className="mt-2 text-neutral-600">
            Contact-form submissions are delivered to my inbox via Resend so I
            can reply. AI chat messages are sent to Groq to generate a response
            and are not persisted. Neither service is used for advertising or
            shared with third parties.
          </p>

          <h2 className="mt-8 text-2xl font-light tracking-[-0.01em] text-ink">Cookies &amp; analytics</h2>
          <p className="mt-2 text-neutral-600">
            This site sets a single cookie-free preference in localStorage for
            theme choice. It does not use tracking cookies, fingerprinting, or
            third-party analytics.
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
