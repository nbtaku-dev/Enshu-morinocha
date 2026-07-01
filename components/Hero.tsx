"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <section id="top" ref={ref} className="relative h-[100svh] overflow-hidden bg-forest-dark">
      {/* Background layers */}
      <motion.div style={{ scale }} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(21,42,29,0.35) 0%, rgba(21,42,29,0.55) 55%, rgba(21,42,29,0.95) 100%), url('/images/hero-forest.svg')",
          }}
        />
      </motion.div>

      <div className="noise-overlay" />

      {/* Ambient steam wisps */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 flex justify-center pointer-events-none">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="absolute bottom-0 w-16 h-40 rounded-full bg-gold/10 blur-2xl animate-steam"
            style={{
              left: `${30 + i * 15}%`,
              animationDelay: `${i * 1.3}s`,
              animationDuration: `${6 + i}s`,
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center"
      >
        <motion.span
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={{ opacity: 1, letterSpacing: "0.5em" }}
          transition={{ duration: 1.6, delay: 2.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-eyebrow text-gold-light mb-6"
        >
          ENSHU MORINOCHA
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.9, ease: [0.16, 1, 0.3, 1] }}
          className="font-mincho text-5xl md:text-7xl lg:text-8xl text-washi font-medium tracking-widest2"
        >
          遠州森乃茶
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-garamond italic text-xl md:text-2xl text-gold-light mt-6 tracking-wide"
        >
          The Art of Brewing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 3.7 }}
          className="hairline w-24 my-8"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-washi/80 text-sm md:text-base tracking-widest2"
        >
          淹れる時間も、味わいのひとつ。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 4.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-5 mt-12"
        >
          <a
            href="#story"
            className="group relative px-10 py-4 border border-gold-light/60 text-washi text-xs tracking-widest2 overflow-hidden transition-colors duration-500 hover:text-forest-dark"
          >
            <span className="absolute inset-0 bg-gold-light translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
            <span className="relative">Explore</span>
          </a>
          <a
            href="#kits"
            className="group relative px-10 py-4 bg-gold text-forest-dark text-xs tracking-widest2 overflow-hidden transition-transform duration-500 hover:scale-[1.03]"
          >
            <span className="relative">Shop</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-washi/60"
      >
        <span className="text-[10px] tracking-widest2">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={16} strokeWidth={1.2} />
        </motion.div>
      </motion.div>
    </section>
  );
}
