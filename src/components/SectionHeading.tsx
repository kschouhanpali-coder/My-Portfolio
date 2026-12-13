"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45 }}
      className="mb-12 max-w-2xl"
    >
      <h2
        className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:leading-[1.12]"
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3.5 text-base leading-relaxed text-slate-400">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
