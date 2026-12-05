import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github } from "lucide-react";
import { PROJECTS } from "@/lib/constants";
import { ProjectThumb } from "@/components/shared/ProjectThumb";
import { ShareLinkButton } from "@/components/shared/ShareLinkButton";
import {
  CloudBackdrop,
  DarkButton,
  AvailablePill,
} from "@/components/portfolio/parts";

/**
 * One shareable page per project, styled to match the redesigned homepage: a
 * cloudy-grey backdrop with a floating white card — back link, tags, title,
 * live/contact CTAs, a Service / Timeline / Tools meta rail, and the screenshot.
 * The global header/footer are suppressed on `/projects/*` (see Navigation).
 */
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: project.title,
      description: project.summary,
      ...(project.image && {
        images: [{ url: project.image, width: 1600, height: 900 }],
      }),
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  const meta = [
    { label: "Service", value: project.category },
    { label: "Timeline", value: project.delivered || project.status },
    { label: "Client", value: project.client },
  ].filter((m): m is { label: string; value: string } => Boolean(m.value));

  return (
    <div className="font-[family-name:var(--font-display)]">
      <CloudBackdrop />
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6">
        <div className="py-2">
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-xs sm:text-[11px] font-medium uppercase tracking-[0.2em] text-ink transition-transform hover:-translate-x-0.5"
            >
              <ArrowLeft size={16} /> Back
            </Link>
            <AvailablePill className="hidden sm:inline-flex" />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            {/* Left: title block */}
            <div>
              <div className="flex flex-wrap gap-2">
                <Tag>{project.category}</Tag>
                {project.client && <Tag>{project.client.split("(")[0].trim()}</Tag>}
              </div>
              <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-light uppercase leading-[1.05] tracking-[-0.01em] text-ink sm:text-6xl">
                {project.title.split(/[—-]/)[0].trim()}
                <span className="ml-3 align-middle text-lg font-medium text-neutral-400 sm:text-2xl">
                  /{project.category}
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-500">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.demoUrl && (
                  <DarkButton href={project.demoUrl} external className="px-6">
                    Live Preview
                  </DarkButton>
                )}
                <Link
                  href="/contact"
                  className="inline-flex items-center border border-ink px-6 py-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-ink hover:text-paper-2"
                >
                  Book a free call
                </Link>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-ink px-5 py-4 text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition-colors hover:bg-ink hover:text-paper-2"
                  >
                    <Github size={15} /> Code
                  </a>
                )}
                <ShareLinkButton
                  path={`/projects/${project.id}`}
                  title={project.title}
                  className="border border-neutral-300 px-5 py-4 text-xs sm:text-[11px] uppercase tracking-[0.22em] text-neutral-700"
                />
              </div>
            </div>

            {/* Right: meta rail */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 lg:block lg:space-y-6 lg:text-right">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="text-[13px] text-neutral-400">{m.label}</dt>
                  <dd className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-neutral-900">
                    {m.value}
                  </dd>
                </div>
              ))}
              <div className="col-span-2 lg:col-span-1">
                <dt className="text-[13px] text-neutral-400">Tools</dt>
                <dd className="mt-2 flex flex-wrap gap-2 lg:justify-end">
                  {project.tech.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </dd>
              </div>
            </div>
          </div>

          {/* Screenshot (or the project's bespoke mockup) */}
          <div className="mt-12 overflow-hidden shadow-[0_30px_60px_-40px_rgba(37,34,31,0.6)] [&>div]:rounded-none [&>div]:border-0">
            <ProjectThumb
              slug={project.thumb}
              title={project.title}
              image={project.image}
            />
          </div>

          {/* Case study: problem, what I built, result */}
          {project.caseStudy && (
            <div className="mt-12 grid gap-8 border-t border-neutral-300 pt-10 md:grid-cols-3">
              <CaseBlock label="The problem">
                <p>{project.caseStudy.problem}</p>
              </CaseBlock>
              <CaseBlock label="What I built">
                <p>{project.caseStudy.solution}</p>
              </CaseBlock>
              <CaseBlock label="The result">
                <ul className="space-y-2">
                  {project.caseStudy.result.map((r) => (
                    <li key={r} className="flex gap-2">
                      <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-ink" />
                      {r}
                    </li>
                  ))}
                </ul>
              </CaseBlock>
            </div>
          )}

          {/* Story */}
          <div className="mx-auto mt-12 max-w-2xl">
            <p className="text-[15px] leading-relaxed text-neutral-600">
              {project.story}
            </p>
            <p className="mt-6 text-sm font-medium text-neutral-500">
              Outcome — {project.outcome}
            </p>
          </div>

          <div className="mx-auto mt-14 flex max-w-2xl flex-col items-start gap-3 border-t border-neutral-300 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-light text-ink">Want something like this for your business?</p>
            <DarkButton href="/contact" className="px-8">
              Book a free call
            </DarkButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function CaseBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-xs sm:text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
        {label}
      </h2>
      <div className="mt-3 text-[15px] leading-relaxed text-neutral-700">{children}</div>
    </section>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-neutral-300 px-3 py-1.5 text-xs sm:text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-600">
      {children}
    </span>
  );
}
