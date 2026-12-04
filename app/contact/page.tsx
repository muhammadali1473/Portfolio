import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  CloudBackdrop,
  PageCard,
  AvailablePill,
  MiniFooter,
} from "@/components/portfolio/parts";
import { ContactPortfolio } from "@/components/portfolio/ContactPortfolio";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Muhammad Ali. Tell me what you're building and I'll reply within one business day.",
  alternates: { canonical: "/contact" },
};

/**
 * Contact in the redesigned style: cloudy backdrop + floating page card, with
 * its own chrome (the global header/footer are suppressed on redesigned routes).
 */
export default function ContactPage() {
  return (
    <div className="font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <PageCard>
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 pb-8 pt-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft size={15} /> Back
            </Link>
            <AvailablePill className="hidden sm:inline-flex" />
          </div>

          <ContactPortfolio />
          <MiniFooter />
        </PageCard>
      </div>
    </div>
  );
}
