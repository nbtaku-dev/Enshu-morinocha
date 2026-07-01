"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export default function Cart() {
  const { items, isOpen, closeCart, removeItem, updateQty, total } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-forest-dark/60 z-[70]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-washi z-[80] flex flex-col shadow-soft"
          >
            <div className="flex items-center justify-between px-8 py-7 border-b border-forest/10">
              <h3 className="font-mincho text-lg tracking-widest2">Your Cart</h3>
              <button onClick={closeCart} aria-label="カートを閉じる">
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone">
                  <ShoppingBag size={32} strokeWidth={1} className="mb-4 opacity-40" />
                  <p className="text-sm">カートは空です</p>
                  <p className="text-xs mt-2 text-stone/70">
                    お好きな茶葉やKitをお選びください
                  </p>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.id} className="flex items-center gap-4">
                      <div className="flex-1">
                        <p className="font-mincho text-sm text-ink">{item.name}</p>
                        <p className="text-xs text-stone mt-1">
                          ¥{item.price.toLocaleString()}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            className="w-6 h-6 flex items-center justify-center border border-forest/20 text-forest"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-xs w-4 text-center">{item.qty}</span>
                          <button
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            className="w-6 h-6 flex items-center justify-center border border-forest/20 text-forest"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-stone hover:text-forest self-start"
                      >
                        削除
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="px-8 py-7 border-t border-forest/10">
              <div className="flex justify-between items-baseline mb-5">
                <span className="text-xs tracking-widest2 text-stone">Subtotal</span>
                <span className="font-garamond text-2xl text-gold-dark">
                  ¥{total.toLocaleString()}
                </span>
              </div>
              <button
                disabled={items.length === 0}
                className="w-full py-4 bg-forest text-washi text-xs tracking-widest2 disabled:opacity-30 hover:bg-forest-dark transition-colors duration-400"
              >
                Checkout（デモ）
              </button>
              <p className="text-[10px] text-stone/70 text-center mt-3">
                ※本サイトはデモです。実際の購入は行われません。
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
