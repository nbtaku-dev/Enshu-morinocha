"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { kits } from "@/lib/data";

const points = [
  "初心者でも失敗しない、写真付きの丁寧な説明書",
  "森町産の茶葉本来の香りを引き出す陶器急須",
  "1杯分から気軽に試せる、少量パッケージ",
];

export default function ProductDetail() {
  const starter = kits[0];
  const { addItem } = useCart();

  return (
    <section className="relative bg-mist py-28 md:py-40 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 md:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-square rounded-sm overflow-hidden shadow-soft"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(21,42,29,0.05), rgba(21,42,29,0.3)), url('${starter.image}')`,
            }}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-eyebrow">Product Detail</span>
          <h3 className="font-mincho text-3xl md:text-4xl mt-4 mb-3">{starter.name}</h3>
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={14} className="fill-gold text-gold" />
            ))}
            <span className="text-xs text-stone ml-2">(128件のレビュー)</span>
          </div>
          <p className="font-garamond text-2xl text-gold-dark mb-6">
            ¥{starter.price.toLocaleString()}
          </p>
          <p className="text-sm text-ink/65 leading-8 mb-8">
            はじめてお茶を淹れる方のための、必要なものすべてが揃うキット。森町産の煎茶と陶器急須、そして丁寧な説明書で、最初の一杯から特別な体験をお届けします。
          </p>

          <div className="mb-8">
            <p className="text-xs tracking-widest2 text-forest mb-3">内容物</p>
            <div className="grid grid-cols-2 gap-2">
              {starter.items.map((item) => (
                <div key={item} className="text-xs text-ink/70 flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <p className="text-xs tracking-widest2 text-forest mb-3">おすすめポイント</p>
            <ul className="space-y-2">
              {points.map((p) => (
                <li key={p} className="text-xs text-ink/70 leading-6 flex gap-2">
                  <span className="text-gold-dark">—</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() =>
              addItem({ id: starter.id, name: starter.name, price: starter.price, type: "kit" })
            }
            className="w-full md:w-auto px-12 py-4 bg-forest text-washi text-xs tracking-widest2 hover:bg-forest-dark transition-colors duration-400"
          >
            Add to Cart
          </button>
        </motion.div>
      </div>
    </section>
  );
}
