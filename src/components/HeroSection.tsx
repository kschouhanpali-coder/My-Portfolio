"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { NeuralBackground } from "./NeuralBackground";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[86vh] items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      {/* Masked Architectural Grid + Soft Centered Glow + Neural Canvas + Seamless Bottom Fade */}
      <div
        aria-hidden="true"
        className="hero-grid-mask pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute top-[42%] left-1/2 h-[380px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/18 via-cyan-500/10 to-indigo-600/12 blur-[120px]"
      />
      <NeuralBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[var(--bg-void)] to-transparent"
      />

      <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col items-center"
        >
          {/* Editorial Serif Name Display */}
          <h1
            className="pb-1 text-5xl font-semibold tracking-tight text-slate-50 sm:text-6xl lg:text-[5rem] lg:leading-[1.18]"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            {PROFILE.name}.
          </h1>

          {/* Clean Executive Role Tagline */}
          <p className="mt-5 text-lg font-medium tracking-tight text-slate-200 sm:text-2xl">
            AI Engineer &amp; ML Developer{" "}
            <span className="text-slate-500">— B.Tech AI &amp; ML</span>
          </p>

          {/* Crisp Simple Introduction */}
          <p className="mt-5 max-w-2xl text-base leading-[1.85] text-slate-400 sm:text-[17px]">
            Building practical AI applications using Python, Machine Learning,
            Large Language Models, and RAG pipelines.
          </p>

          {/* Refined Inline Action Row */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[15px] font-medium">
            <Link
              href="/resume"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-blue-400 transition hover:border-blue-500 hover:text-cyan-300"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-blue-400 transition hover:border-blue-500 hover:text-cyan-300"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-blue-400 transition hover:border-blue-500 hover:text-cyan-300"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#experience"
              className="group inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-blue-400 transition hover:border-blue-500 hover:text-cyan-300"
            >
              <span>View Work</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
