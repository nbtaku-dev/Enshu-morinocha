"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { quizQuestions, teas, kits, TasteProfile } from "@/lib/data";
import SectionHeading from "./SectionHeading";

const emptyProfile: TasteProfile = { amami: 0, umami: 0, kaori: 0, shibumi: 0, koku: 0 };

export default function TasteQuiz() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<TasteProfile>(emptyProfile);
  const [boldness, setBoldness] = useState(0);
  const [done, setDone] = useState(false);

  const question = quizQuestions[step];

  function handleAnswer(optionIndex: number) {
    const option = question.options[optionIndex];
    setProfile((prev) => {
      const next = { ...prev };
      (Object.keys(option.scores) as (keyof TasteProfile)[]).forEach((key) => {
        next[key] += option.scores[key] ?? 0;
      });
      return next;
    });
    setBoldness((b) => b + optionIndex);

    if (step === quizQuestions.length - 1) {
      setDone(true);
    } else {
      setStep((s) => s + 1);
    }
  }

  function reset() {
    setStep(0);
    setProfile(emptyProfile);
    setBoldness(0);
    setDone(false);
  }

  const dominant = (Object.keys(profile) as (keyof TasteProfile)[]).reduce((a, b) =>
    profile[a] >= profile[b] ? a : b
  );

  const recommendedTea = [...teas].sort(
    (a, b) => b.taste[dominant] - a.taste[dominant]
  )[0];

  const kitIndex = Math.min(3, Math.floor(boldness / 3));
  const recommendedKit = kits[kitIndex];

  const tempSuggestion = dominant === "kaori" || dominant === "shibumi" ? "80℃前後" : "65℃前後";

  return (
    <section id="quiz" className="relative bg-washi py-28 md:py-40 px-6">
      <div className="max-w-2xl mx-auto">
        <SectionHeading eyebrow="Taste Diagnosis" title="味診断" titleEn="Find Your Cup" />

        <div className="mt-16 relative min-h-[360px]">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex items-center gap-2 mb-8">
                  {quizQuestions.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                        i <= step ? "bg-gold" : "bg-forest/10"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-stone tracking-widest2 mb-4">
                  Q{step + 1} / {quizQuestions.length}
                </p>
                <h3 className="font-mincho text-2xl md:text-3xl mb-10 leading-relaxed">
                  {question.question}
                </h3>
                <div className="space-y-4">
                  {question.options.map((option, i) => (
                    <button
                      key={option.label}
                      onClick={() => handleAnswer(i)}
                      className="w-full text-left px-6 py-5 border border-forest/15 hover:border-gold hover:bg-mist transition-all duration-300 text-sm text-ink/80"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <Sparkles className="mx-auto text-gold mb-6" size={28} strokeWidth={1.2} />
                <p className="section-eyebrow mb-4">Your Result</p>
                <h3 className="font-mincho text-2xl md:text-3xl mb-10">
                  あなたにおすすめの一杯
                </h3>

                <div className="grid sm:grid-cols-3 gap-4 text-left mb-10">
                  <div className="bg-mist p-6 rounded-sm">
                    <p className="text-[10px] tracking-widest2 text-stone mb-2">おすすめKit</p>
                    <p className="font-mincho text-lg text-forest">{recommendedKit.name}</p>
                    <p className="font-garamond text-gold-dark mt-1">
                      ¥{recommendedKit.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-mist p-6 rounded-sm">
                    <p className="text-[10px] tracking-widest2 text-stone mb-2">おすすめ茶葉</p>
                    <p className="font-mincho text-lg text-forest">{recommendedTea.name}</p>
                    <p className="text-xs text-ink/50 mt-1">{recommendedTea.kana}</p>
                  </div>
                  <div className="bg-mist p-6 rounded-sm">
                    <p className="text-[10px] tracking-widest2 text-stone mb-2">おすすめ温度</p>
                    <p className="font-mincho text-lg text-forest">{tempSuggestion}</p>
                  </div>
                </div>

                <button
                  onClick={reset}
                  className="inline-flex items-center gap-2 text-xs tracking-widest2 text-stone hover:text-forest transition-colors"
                >
                  <RotateCcw size={14} />
                  もう一度診断する
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
