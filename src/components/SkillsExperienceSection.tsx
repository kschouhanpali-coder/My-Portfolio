"use client";

import { motion } from "framer-motion";
import {
  Binary,
  Box,
  Brain,
  Braces,
  Code2,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Network,
  Sparkles,
  Table2,
  Terminal,
  Wrench,
} from "lucide-react";
import { EXPERIENCE, SKILL_CATEGORIES } from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  languages: <Code2 className="h-5 w-5 text-blue-400" />,
  tools: <Wrench className="h-5 w-5 text-blue-400" />,
  "ai-concepts": <Brain className="h-5 w-5 text-blue-400" />,
  coursework: <Database className="h-5 w-5 text-blue-400" />,
};

const SKILL_ICONS: Record<string, React.ReactNode> = {
  C: <Terminal className="h-3.5 w-3.5 text-sky-400" />,
  Python: <FileCode2 className="h-3.5 w-3.5 text-amber-400" />,
  Java: <Code2 className="h-3.5 w-3.5 text-orange-400" />,
  NumPy: <Binary className="h-3.5 w-3.5 text-cyan-400" />,
  Pandas: <Table2 className="h-3.5 w-3.5 text-indigo-400" />,
  "Scikit-learn": <Layers className="h-3.5 w-3.5 text-amber-400" />,
  LangChain: <Network className="h-3.5 w-3.5 text-emerald-400" />,
  LangGraph: <Network className="h-3.5 w-3.5 text-cyan-400" />,
  Supabase: <Database className="h-3.5 w-3.5 text-emerald-400" />,
  Git: <GitBranch className="h-3.5 w-3.5 text-orange-400" />,
  GitHub: <GitHubIcon className="h-3.5 w-3.5 text-slate-300" />,
  "VS Code": <Code2 className="h-3.5 w-3.5 text-blue-400" />,
  Docker: <Container className="h-3.5 w-3.5 text-sky-400" />,
  "Machine Learning": <Brain className="h-3.5 w-3.5 text-blue-400" />,
  "Generative AI & LLMs": <Sparkles className="h-3.5 w-3.5 text-cyan-400" />,
  "Retrieval-Augmented Generation (RAG)": (
    <Layers className="h-3.5 w-3.5 text-indigo-400" />
  ),
  "Object Oriented Programming (OOPs)": (
    <Box className="h-3.5 w-3.5 text-blue-400" />
  ),
  "Data Structures & Algorithms": (
    <Braces className="h-3.5 w-3.5 text-cyan-400" />
  ),
  "Operating Systems": <Cpu className="h-3.5 w-3.5 text-slate-400" />,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Skills" />

        <div className="grid gap-7 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="glass-panel glass-panel-hover rounded-2xl p-7 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/12">
                  {CATEGORY_ICONS[category.id] ?? (
                    <Cpu className="h-5 w-5 text-blue-400" />
                  )}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-slate-100">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex cursor-default items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[13px] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-600 hover:text-white hover:shadow-[0_4px_14px_rgba(59,130,246,0.35)]"
                  >
                    {SKILL_ICONS[skill] ?? (
                      <Code2 className="h-3.5 w-3.5 text-blue-400" />
                    )}
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-space-grid bg-[#030712] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Work" />

        {/* Clean Minimal Timeline */}
        <div className="relative space-y-12 before:absolute before:top-2.5 before:bottom-3 before:left-[5px] before:w-px before:bg-white/15">
          {EXPERIENCE.map((exp, idx) => (
            <motion.div
              key={`${exp.organization}-${exp.duration}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative pl-9 sm:pl-11"
            >
              {/* Subtle Crisp Timeline Dot */}
              <span
                aria-hidden="true"
                className="timeline-node absolute top-2.5 left-[2px] h-[7px] w-[7px] rounded-full bg-slate-100 ring-4 ring-white/10"
              />

              {/* Header Row: Role · Organization + Right-Aligned Date */}
              <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline sm:gap-6">
                <h3 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-[19px]">
                  {exp.role}{" "}
                  <span className="font-normal text-slate-400">
                    · {exp.organization}
                  </span>
                </h3>
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  {exp.duration}
                </span>
              </div>

              {/* Monospace Subtitle */}
              <p className="mt-1 font-mono text-xs text-slate-500">
                {exp.type}
              </p>

              {/* Clean 2-Line Bullets */}
              <ul className="mt-4 max-w-4xl space-y-3">
                {exp.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-justify text-sm leading-[1.7] text-slate-300 sm:text-[15px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-500"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Subtle Monospace Tags */}
              {exp.tags && exp.tags.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
