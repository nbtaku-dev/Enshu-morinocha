"use client";

import { motion } from "framer-motion";
import { teas } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import { useCart } from "@/lib/cart-context";

export default function TeaLeafCards() {
  const { addItem } = useCart();

  return (
    <section id="teas" className="relative bg-forest-dark py-28 md:py-40 px-6 overflow-hidden">
      <div className="noise-overlay" />
      <div className="max-w-7xl mx-auto relative">
        <SectionHeading
          eyebrow="Our Tea Leaves"
          title="森町が育てた、四つの茶葉。"
          titleEn="The Selection"
          dark
          description="一枚一枚、丁寧に育てられた茶葉。それぞれが異なる香り、甘み、渋みを持っています。"
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          {teas.map((tea, i) => (
            <motion.div
              key={tea.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="glass-dark relative overflow-hidden rounded-sm p-8 md:p-10 flex flex-col md:flex-row gap-8"
            >
              {tea.limited && (
                <div className="absolute top-0 left-0 bg-gold text-forest-dark text-[10px] tracking-widest2 px-4 py-1.5">
                  LIMITED
                </div>
              )}
              <div className="relative w-full md:w-40 aspect-square shrink-0 rounded-sm overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(21,42,29,0.05), rgba(21,42,29,0.35)), url('${tea.image}')`,
                  }}
                />
              </div>

              <div className="flex-1 flex flex-col">
                <div className="flex items-baseline justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-mincho text-2xl text-washi">{tea.name}</h3>
                    <p className="font-garamond italic text-gold-light/70 text-sm">
                      {tea.kana}
                    </p>
                  </div>
                  <p className="font-garamond text-xl text-gold-light">
                    ¥{tea.price.toLocaleString()}
                  </p>
                </div>

                <p className="text-washi/60 text-xs leading-6 mt-4 flex-1">
                  {tea.description}
                </p>

                <div className="grid grid-cols-3 gap-2 my-5">
                  {(
                    [
                      ["香り", tea.taste.kaori],
                      ["甘味", tea.taste.amami],
                      ["渋味", tea.taste.shibumi],
                    ] as [string, number][]
                  ).map(([label, val]) => (
                    <div key={label} className="text-center">
                      <div className="h-1 bg-washi/10 rounded-full overflow-hidden mb-1.5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.3 }}
                          className="h-full bg-gold"
                        />
                      </div>
                      <span className="text-[10px] text-washi/50 tracking-wide">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[11px] text-washi/50 mb-5">
                  <span>おすすめ温度: {tea.recommendedTemp}</span>
                  <span>お菓子: {tea.pairing}</span>
                </div>

                <button
                  onClick={() =>
                    addItem({ id: tea.id, name: tea.name, price: tea.price, type: "tea" })
                  }
                  className="w-full py-3 border border-gold/40 text-gold-light text-xs tracking-widest2 hover:bg-gold hover:text-forest-dark hover:border-gold transition-colors duration-400"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
