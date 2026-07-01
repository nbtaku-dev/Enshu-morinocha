"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { stats } from "@/lib/data";

function Counter({ value, isYear }: { value: number; isYear?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(isYear ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (isYear) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, isYear]);

  return (
    <span ref={ref} className="font-mincho text-4xl md:text-6xl text-gold tabular-nums">
      {display}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="relative bg-forest-dark py-24 md:py-32 px-6 overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-6xl mx-auto relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <Counter value={stat.value} isYear={stat.isYear} />
              <span className="text-gold-light/80 text-sm mt-1">{stat.suffix}</span>
              <span className="text-washi/60 text-xs tracking-widest2 mt-3">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
