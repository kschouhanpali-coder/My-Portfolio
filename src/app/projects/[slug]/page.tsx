import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { Navbar } from "@/components/Navbar";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.name} — ${project.tagline}`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {/* Clean Editorial Case Study Header */}
        <header className="mt-8 border-b border-white/10 pb-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
              {project.category}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {project.tagline}
            </span>
          </div>

          <h1
            className="mt-4 text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {project.name}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-[1.8] text-slate-300 sm:text-lg">
            {project.shortDescription}
          </p>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>View on GitHub</span>
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Launch Live Demo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>

          {/* Clean Full-Width Highlights Strip */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.visualModules.map((mod) => (
              <div
                key={mod.label}
                className="rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3.5"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  {mod.label}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-100">
                  {mod.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        {/* Problem & Solution */}
        <section className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              The Problem
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-slate-300 sm:text-[15px]">
              {project.problemStatement}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
              The Solution
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-slate-300 sm:text-[15px]">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Architecture Flow */}
        <section className="border-b border-white/10 py-10">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            System Architecture
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {project.architectureSteps.map((step, i) => (
              <div
                key={step}
                className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
              >
                <span className="font-mono text-[11px] font-semibold text-blue-400">
                  0{i + 1}
                </span>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-200">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities, Outcomes & Tech Stack */}
        <section className="grid gap-10 border-b border-white/10 py-10 md:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Key Capabilities
            </h2>
            <ul className="mt-4 space-y-3">
              {project.keyFeatures.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                Verified Outcomes
              </h2>
              <ul className="mt-4 space-y-3">
                {project.verifiedOutcomes.map((out) => (
                  <li
                    key={out}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Technologies Used
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Next / Previous Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
          >
            <div>
              <span className="font-mono text-[11px] text-slate-400">
                ← Previous Project
              </span>
              <p className="mt-1 font-semibold text-slate-100">
                {prevProject.name}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-cyan-400" />
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5 text-right sm:flex-row-reverse"
          >
            <div>
              <span className="font-mono text-[11px] text-slate-400">
                Next Project →
              </span>
              <p className="mt-1 font-semibold text-slate-100">
                {nextProject.name}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-cyan-400" />
          </Link>
        </nav>
      </main>

      <footer className="py-8 text-center font-mono text-xs text-slate-500">
        &copy; {new Date().getFullYear()} {PROFILE.name}
      </footer>
    </div>
  );
}
