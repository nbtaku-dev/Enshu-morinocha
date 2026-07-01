"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { kits } from "@/lib/data";

const rows: { label: string; key: keyof (typeof kits)[number] }[] = [
  { label: "急須", key: "kyusu" },
  { label: "茶葉", key: "teaIncluded" },
  { label: "茶こし", key: "strainer" },
  { label: "説明書", key: "manual" },
  { label: "サポート", key: "support" },
];

export default function KitComparisonTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-28 overflow-x-auto"
    >
      <h3 className="font-mincho text-xl text-center mb-10 text-ink">Kit 比較表</h3>
      <table className="w-full min-w-[640px] border-collapse">
        <thead>
          <tr>
            <th className="text-left py-4 px-4 text-xs tracking-widest2 text-stone font-normal w-40"> </th>
            {kits.map((kit) => (
              <th
                key={kit.id}
                className="py-4 px-4 text-center font-mincho text-sm text-forest border-b border-forest/15"
              >
                {kit.name}
                <div className="font-garamond text-gold-dark text-base mt-1">
                  ¥{kit.price.toLocaleString()}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={row.label} className={ri % 2 === 0 ? "bg-mist/50" : ""}>
              <td className="py-4 px-4 text-xs text-stone tracking-wide">{row.label}</td>
              {kits.map((kit) => (
                <td key={kit.id} className="py-4 px-4 text-center text-xs text-ink/70">
                  {typeof kit[row.key] === "boolean" ? (
                    kit[row.key] ? (
                      <Check size={16} className="inline text-gold-dark" strokeWidth={1.5} />
                    ) : (
                      "—"
                    )
                  ) : (
                    String(kit[row.key])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
