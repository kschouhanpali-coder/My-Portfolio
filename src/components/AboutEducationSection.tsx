"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function AboutEducationSection() {
  const [photoError, setPhotoError] = useState(false);

  return (
    <section id="about" className="relative pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="About Me" />

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Clean Glass Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
            className="relative mx-auto w-full max-w-[300px] lg:col-span-4 lg:mx-0"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-blue-600/25 via-cyan-500/15 to-transparent blur-3xl"
            />

            <div className="glass-panel glass-panel-hover relative aspect-[3/4] w-full overflow-hidden rounded-3xl">
              {!photoError ? (
                <Image
                  src="/profile.jpg"
                  alt={PROFILE.name}
                  fill
                  onError={() => setPhotoError(true)}
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071029] via-[#0c1a3d] to-[#040814]">
                  <span
                    className="text-3xl font-bold tracking-wider text-slate-100"
                    style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                    }}
                  >
                    {PROFILE.initials}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Pure Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <h3
              className="max-w-2xl text-2xl font-semibold leading-[1.35] tracking-tight text-slate-100 sm:text-[1.85rem]"
              style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              Hi! I&apos;m Kritesh, a Python &amp; ML Developer and
              <br className="hidden sm:block" />{" "}
              <a
                href="#projects"
                className="inline-block border-b-2 border-blue-500 pb-0.5 text-blue-400 transition hover:-translate-y-0.5 hover:text-cyan-300"
              >
                AI Engineer
              </a>
            </h3>

            <div className="mt-6 max-w-2xl space-y-5 text-justify text-base leading-[1.8] text-slate-400 sm:text-[17px]">
              <p>
                I&apos;m Kritesh Singh Chouhan, a B.Tech Artificial Intelligence
                &amp; Machine Learning student at JIET Jodhpur. I enjoy turning
                complex AI ideas into simple, useful software using Python,
                Machine Learning, Prompt Engineering, and Large Language Models,
                with a strong focus on building applications that are reliable
                and easy to use.
              </p>
              <p>
                During my Generative AI training at SIN School of AI, I worked
                on prompt design, LLM API integrations, and interactive web
                apps connected to backend databases. Since then, I have built
                projects like{" "}
                <span className="whitespace-nowrap">RAG-Forge</span> for
                document retrieval and evaluation,{" "}
                <span className="whitespace-nowrap">Nova-Agent</span> for
                multi-agent workflows, and ResumeIQ for AI-powered resume
                feedback. Right now, I&apos;m looking for AI Engineer
                internships and roles where I can contribute and keep learning.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
