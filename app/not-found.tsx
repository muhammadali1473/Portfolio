import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { CloudBackdrop } from "@/components/portfolio/parts";

export const metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <section className="mx-auto flex min-h-[80vh] max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <p className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">
          Error 404
        </p>
        <h1 className="mt-4 font-script text-[clamp(72px,16vw,200px)] font-normal leading-none text-ink">
          Lost
        </h1>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-neutral-600">
          The page you&apos;re looking for doesn&apos;t exist, or it moved and
          forgot to forward its address.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 bg-ink px-8 py-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.24em] text-paper-2 transition-[padding,background-color] duration-500 hover:bg-black hover:px-10"
          >
            <Home size={14} aria-hidden /> Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border-b border-ink pb-1.5 text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-opacity hover:opacity-60"
          >
            <ArrowLeft size={14} aria-hidden /> Contact Muhammad
          </Link>
        </div>
      </section>
    </div>
  );
}
