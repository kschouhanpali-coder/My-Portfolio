"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LinkedInIcon } from "./BrandIcons";

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative flex min-h-[75vh] items-center justify-center py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold tracking-tight text-slate-50 sm:text-6xl sm:leading-[1.1]">
            Let&apos;s build something
            <br />
            great together.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-[17px]">
            I&apos;m looking for AI &amp; ML engineering internships. Reach out
            about AI roles, projects, or collaborations.
          </p>
        </motion.div>

        {/* Centered Clean Glass Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="glass-panel rounded-3xl px-6 py-10 sm:px-14 sm:py-14"
        >
          {/* Centered Email */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-mono text-xs uppercase tracking-wider text-blue-400">
              Email
            </span>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-base font-medium text-slate-100 transition hover:text-cyan-300 sm:text-lg"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                aria-label="Copy email address"
                className="rounded-md p-1 text-slate-400 transition hover:bg-white/5 hover:text-cyan-300"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Clean Two-Button Pill Actions */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>Say Hello</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-slate-100 transition hover:-translate-y-0.5 hover:border-blue-400 hover:text-cyan-300"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
          </div>
        </motion.div>

        {/* Subtle Copyright Footer */}
        <p className="mt-14 font-mono text-xs text-slate-500">
          &copy; {currentYear} {PROFILE.name}. All rights reserved.
        </p>
      </div>
    </section>
  );
}
