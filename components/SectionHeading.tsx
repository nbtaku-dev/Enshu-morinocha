"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  titleEn,
  align = "center",
  dark = false,
  description,
}: {
  eyebrow: string;
  title: string;
  titleEn?: string;
  align?: "center" | "left";
  dark?: boolean;
  description?: string;
}) {
  return (
    <div
      className={`flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      }`}
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`section-eyebrow ${dark ? "text-gold-light" : ""}`}
      >
        {eyebrow}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`font-mincho mt-4 text-3xl md:text-5xl font-medium leading-relaxed ${
          dark ? "text-washi" : "text-ink"
        }`}
      >
        {title}
      </motion.h2>
      {titleEn && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={`font-garamond italic mt-3 text-lg tracking-wide ${
            dark ? "text-gold-light/80" : "text-stone"
          }`}
        >
          {titleEn}
        </motion.p>
      )}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className={`mt-6 max-w-xl text-sm md:text-base leading-8 ${
            dark ? "text-washi/70" : "text-ink/60"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
