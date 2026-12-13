"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";

const FILTERS: Array<"All" | ProjectItem["category"]> = [
  "All",
  "GenAI & RAG",
  "Agents & ML",
  "Interactive Apps",
];

const PROJECT_DETAILS: Record<
  string,
  { subtitle: string; body: string }
> = {
  resumeiq: {
    subtitle:
      "Dual-LLM ATS evaluation, skill-gap diagnostics & bullet optimization",
    body: "AI-powered resume intelligence platform built with Streamlit, Anthropic Claude, and Groq fallback. Parses PDF and DOCX resumes against target job descriptions to score Technical, Experience, and Presentation fit, rewrite weak bullets, audit GitHub/LinkedIn profiles, and generate a personalized 2-year career roadmap.",
  },
  "rag-forge": {
    subtitle:
      "6-stage traceable RAG workflow with TF-IDF, ChromaDB & live evaluation",
    body: "Interactive studio for designing, debugging, and evaluating Retrieval-Augmented Generation pipelines. Supports PDF, DOCX, TXT, and batch URL ingestion, live Top-K and temperature tuning, ChromaDB similarity verification, and a real-time dashboard tracking precision, faithfulness, recall, and latency.",
  },
  "nova-agent": {
    subtitle:
      "5 domain-specialized personas with LangChain RAG & Gemini/Groq failover",
    body: "Multi-agent AI dashboard orchestrating five domain-expert personas across AI safety, AGI strategy, scientific AI, sovereign AI, and SaaS. Combines LangChain RAG retrieval with automatic Google Gemini primary and Groq (Llama 3) fallback routing, monitored live via a Modules health dashboard.",
  },
  "jiet-ai-assistant": {
    subtitle:
      "FastAPI + LangChain + FAISS semantic search with live RAG Inspector",
    body: "Source-backed institutional assistant built for JIET Jodhpur to answer admissions, placements, and course queries. Features FAISS vector retrieval, configurable Top-K, chunk size, and overlap parameters, a Dockerized FastAPI backend, and a RAG Inspector showing exact retrieved context.",
  },
  interviewforge: {
    subtitle:
      "JD-grounded question synthesis & weighted 1–5 scoring matrix",
    body: "Browser-based interview suite builder for campus placements and engineering hiring. Converts job descriptions into Technical, Scenario, Behavioral, and Role-Fit questions with configurable Easy/Medium/Hard distributions, a weighted 1–5 evaluation rubric, and Smart Offline, Groq, Gemini, and OpenAI engines.",
  },
  "neural-genesis": {
    subtitle:
      "Interactive neuron simulator, 6-function matrix & backpropagation visualizer",
    body: "Dark-themed deep learning education platform for building intuition around neural network math. Provides real-time Input, Weight, and Bias sliders in Synaptic Lab, side-by-side comparison across six activation functions, visual vanishing-gradient breakdowns, and live KaTeX formula rendering.",
  },
  alumconnect: {
    subtitle:
      "3-step onboarding, track-matched mentors & mock interview engine",
    body: "Personalized mentorship chatbot guiding students across AI/ML, Data Science, Software Dev, and Product tracks. Pairs learners with domain alumni personas for tailored career roadmaps, high-impact project ideas, resume tips, and interactive mock interviews with feedback.",
  },
  "pro-chess": {
    subtitle:
      "3-tier AI opponent, Fischer +2s clocks & standard PGN export",
    body: "Zero-dependency browser chess application supporting Easy, Medium, and Hard AI tiers as well as local 1v1 multiplayer. Includes 5-minute + 2s Fischer increment timers, move-by-move history traversal, LocalStorage leaderboard tracking, and standard PGN game export.",
  },
};

function ProjectDetailCard({ project }: { project: ProjectItem }) {
  const detail = PROJECT_DETAILS[project.slug] ?? {
    subtitle: project.tagline,
    body: project.shortDescription,
  };

  return (
    <div className="glass-panel flex flex-col gap-5 rounded-2xl p-7 sm:p-8">
      {/* Title */}
      <div>
        <h3 className="text-[1.45rem] font-bold leading-snug tracking-tight text-slate-50 sm:text-[1.6rem]">
          {project.name} — {project.tagline}
        </h3>
        <p className="mt-2.5 text-[15px] font-medium leading-snug text-blue-400">
          {detail.subtitle}
        </p>
      </div>

      {/* Detailed Description */}
      <p className="text-justify text-[15px] leading-[1.7] text-slate-300">
        {detail.body}
      </p>

      {/* Built With */}
      <div className="pt-1">
        <p className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
          Built With
        </p>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Clean Action Buttons */}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-blue-500/10"
        >
          <GitHubIcon className="h-4 w-4" />
          <span>Source Code</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
        </a>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-blue-500"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof FILTERS)[number]>("All");
  const [activeSlug, setActiveSlug] = useState<string>(PROJECTS[0].slug);

  const filteredProjects =
    selectedFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedFilter);

  const activeProject =
    filteredProjects.find((p) => p.slug === activeSlug) ?? filteredProjects[0];

  const handleFilterChange = (filter: (typeof FILTERS)[number]) => {
    setSelectedFilter(filter);
    const nextList =
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter);
    if (nextList.length > 0 && !nextList.some((p) => p.slug === activeSlug)) {
      setActiveSlug(nextList[0].slug);
    }
  };

  return (
    <section id="projects" className="relative pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Projects"
            description="Interactive AI tools, RAG studios, and multi-agent applications."
          />

          {/* Category Filter Pills */}
          <div className="mb-12 flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const count =
                filter === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === filter).length;
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => handleFilterChange(filter)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                    active
                      ? "border-blue-500 bg-blue-600 text-white shadow-[0_4px_16px_-2px_rgba(37,99,235,0.55)]"
                      : "border-white/10 bg-white/[0.04] text-slate-400 hover:-translate-y-0.5 hover:border-white/25 hover:text-slate-100"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-white/25 text-white"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Split Layout (Balanced 50/50) */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Minimal Project Index */}
          <div className="border-b border-white/10 lg:col-span-6">
            {filteredProjects.map((project) => {
              const isSelected = activeProject?.slug === project.slug;
              return (
                <div key={project.slug} className="border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveSlug(project.slug)}
                    onMouseEnter={() => setActiveSlug(project.slug)}
                    className="group relative flex w-full items-center justify-between gap-4 px-2 py-5 text-left transition-colors focus:outline-none sm:px-3"
                  >
                    {/* Active Left Accent Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 left-0 h-3/5 w-[3px] -translate-y-1/2 rounded-full bg-gradient-to-b from-blue-400 to-cyan-400 transition-transform duration-200 ${
                        isSelected
                          ? "scale-y-100"
                          : "scale-y-0 group-hover:scale-y-50"
                      }`}
                    />

                    <div
                      className={`flex flex-col gap-0.5 transition-transform duration-300 ${
                        isSelected
                          ? "translate-x-3"
                          : "group-hover:translate-x-2"
                      }`}
                    >
                      <span
                        className={`text-xl font-bold tracking-tight transition-colors sm:text-[1.45rem] ${
                          isSelected
                            ? "text-blue-400"
                            : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {project.name}
                      </span>
                      <span
                        className={`text-sm transition-colors ${
                          isSelected
                            ? "text-slate-200"
                            : "text-slate-500 group-hover:text-slate-300"
                        }`}
                      >
                        {project.tagline}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <ArrowRight
                        className={`hidden h-4 w-4 transition-all duration-200 lg:inline-block ${
                          isSelected
                            ? "translate-x-0 text-blue-400 opacity-100"
                            : "-translate-x-2 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                        }`}
                      />
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform lg:hidden ${
                          isSelected ? "rotate-180 text-blue-400" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {/* Mobile Inline Accordion */}
                  {isSelected ? (
                    <div className="pb-6 lg:hidden">
                      <ProjectDetailCard project={project} />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right Sticky Preview Card */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
            <AnimatePresence mode="wait">
              {activeProject ? (
                <motion.div
                  key={activeProject.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProjectDetailCard project={activeProject} />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
