"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { reviews } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  return (
    <section className="relative bg-washi py-28 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Voices"
          title="お客様の声"
          titleEn="What They Say"
        />

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative bg-white border border-forest/10 rounded-sm p-8 shadow-soft"
            >
              <Quote className="absolute top-6 right-6 text-gold/20" size={32} />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <Star key={s} size={13} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="font-mincho text-base text-ink/80 leading-8 mb-6">
                "{review.quote}"
              </p>
              <div className="hairline w-10 mb-4" />
              <p className="text-xs text-ink/50 tracking-wide">
                {review.name} — {review.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
