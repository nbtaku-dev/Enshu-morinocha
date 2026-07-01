"use client";

import { motion } from "framer-motion";
import { kits } from "@/lib/data";
import SectionHeading from "./SectionHeading";
import KitComparisonTable from "./KitComparisonTable";
import { useCart } from "@/lib/cart-context";

export default function KitCards() {
  const { addItem } = useCart();

  return (
    <section id="kits" className="relative bg-washi py-28 md:py-40 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Brewing Kits"
          title="はじめる、あなたのKitを。"
          titleEn="Choose Your Kit"
          description="初めての方から、こだわりを極めたい方まで。4つのKitから、あなたに合う一式をお選びください。"
        />

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kits.map((kit, i) => (
            <motion.div
              key={kit.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className={`group relative flex flex-col overflow-hidden rounded-sm border ${
                i === 2
                  ? "border-gold shadow-gold"
                  : "border-forest/10 shadow-soft"
              } bg-white`}
            >
              {i === 2 && (
                <div className="absolute top-0 right-0 bg-gold text-forest-dark text-[10px] tracking-widest2 px-4 py-1.5 z-10">
                  RECOMMENDED
                </div>
              )}
              <div className="relative aspect-[4/3] overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(21,42,29,0.1), rgba(21,42,29,0.4)), url('${kit.image}')`,
                  }}
                />
              </div>
              <div className="flex flex-col flex-1 p-7">
                <h3 className="font-mincho text-xl text-ink">{kit.name}</h3>
                <p className="text-xs text-stone mt-1 tracking-wide">{kit.tagline}</p>
                <p className="font-garamond text-2xl text-gold-dark mt-4">
                  ¥{kit.price.toLocaleString()}
                </p>
                <div className="hairline my-5" />
                <ul className="space-y-2 flex-1">
                  {kit.items.slice(0, 3).map((item) => (
                    <li key={item} className="text-xs text-ink/60 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() =>
                    addItem({ id: kit.id, name: kit.name, price: kit.price, type: "kit" })
                  }
                  className="mt-6 w-full py-3 border border-forest text-forest text-xs tracking-widest2 hover:bg-forest hover:text-washi transition-colors duration-400"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <KitComparisonTable />
      </div>
    </section>
  );
}
