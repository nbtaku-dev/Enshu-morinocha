"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
        >
          <div className="relative flex flex-col items-center">
            {/* Kyusu silhouette with steam */}
            <div className="relative w-24 h-24 mb-8">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full"
                fill="none"
              >
                <motion.path
                  d="M20 55 Q20 40 35 38 L65 38 Q80 40 80 55 L78 68 Q76 78 65 78 L35 78 Q24 78 22 68 Z"
                  stroke="#C6A96A"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                />
                <motion.path
                  d="M78 50 Q92 48 90 60 Q88 68 78 64"
                  stroke="#C6A96A"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.4, ease: "easeInOut" }}
                />
                <motion.path
                  d="M22 45 L12 30"
                  stroke="#C6A96A"
                  strokeWidth="1.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: "easeInOut" }}
                />
              </svg>
              {/* Steam wisps */}
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="absolute left-1/2 top-2 w-6 h-10 rounded-full bg-gold/30 blur-md animate-steam"
                  style={{
                    animationDelay: `${i * 0.8}s`,
                    transform: `translateX(${(i - 1) * 10 - 12}px)`,
                  }}
                />
              ))}
            </div>
            <motion.p
              className="font-mincho text-gold text-sm tracking-widest3 text-center"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              遠 州 森 乃 茶
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
