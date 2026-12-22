"use client";

import { motion } from "motion/react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "center" | "start";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center items-center" : "text-right items-start";

  return (
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
      className={`flex flex-col gap-4 ${alignment} ${className}`}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#2563eb]/[0.07] px-4 py-1.5 text-sm font-semibold text-[#1d4ed8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.35] text-[#0f172a] sm:text-4xl md:text-[2.65rem]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-8 text-[#5b6b80] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
