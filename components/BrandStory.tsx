"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const storyBlocks = [
  {
    num: "01",
    title: "森町とは",
    en: "Mori Town",
    text: "静岡県周智郡森町。遠州の山あいに広がるこの町は、茶の栽培に理想的な寒暖差と朝霧に恵まれています。江戸の昔から続く茶農家が、一枚一枚の畑を大切に守り続けてきました。",
    image: "/images/story-town.svg",
  },
  {
    num: "02",
    title: "遠州森乃茶とは",
    en: "The Brand",
    text: "森町の茶葉を、最も美しい形で届けるために生まれたブランド。茶葉そのものの品質はもちろん、器・湯温・時間——淹れるという行為全体をひとつの作品として設計しています。",
    image: "/images/story-brand.svg",
  },
  {
    num: "03",
    title: "価値を届けるという選択",
    en: "Our Philosophy",
    text: "大量生産、大量消費ではなく、一杯にかける時間を大切にする人へ。数量を追わず、質を追う。それが遠州森乃茶が選んだ、静かな在り方です。",
    image: "/images/story-philosophy.svg",
  },
];

export default function BrandStory() {
  return (
    <section id="story" className="relative bg-washi py-28 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Brand Story"
          title="森町の静けさから、生まれた茶。"
          titleEn="A Quiet Origin"
          description="遠州の山と霧が育んだ茶葉を、ひとつの体験として届けたい。それが遠州森乃茶のはじまりです。"
        />

        <div className="mt-24 space-y-28 md:space-y-40">
          {storyBlocks.map((block, i) => (
            <motion.div
              key={block.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col md:flex-row items-center gap-10 md:gap-20 ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-soft">
                  <div
                    className="absolute inset-0 bg-cover bg-center scale-105"
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(21,42,29,0.05), rgba(21,42,29,0.25)), url('${block.image}')`,
                    }}
                  />
                  <div className="absolute top-6 left-6 font-garamond italic text-5xl text-washi/90">
                    {block.num}
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <span className="section-eyebrow">{block.en}</span>
                <h3 className="font-mincho text-2xl md:text-4xl mt-4 mb-6 leading-relaxed">
                  {block.title}
                </h3>
                <p className="text-ink/65 leading-8 text-sm md:text-base max-w-md">
                  {block.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
