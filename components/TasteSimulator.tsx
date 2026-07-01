"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import RadarChart from "./RadarChart";
import SectionHeading from "./SectionHeading";
import { TasteProfile } from "@/lib/data";

type Kyusu = "陶器" | "磁器" | "鉄瓶";

const kyusuList: { id: Kyusu; desc: string }[] = [
  { id: "陶器", desc: "土の温かみが旨味とコクを引き出す" },
  { id: "磁器", desc: "香りを澄んだまま伝える、繊細な器" },
  { id: "鉄瓶", desc: "力強い抽出で、コクと渋みが際立つ" },
];

function clamp(v: number, min = 0, max = 100) {
  return Math.min(max, Math.max(min, v));
}

function computeProfile(temp: number, time: number, kyusu: Kyusu): TasteProfile {
  const t = (temp - 60) / 35; // 0..1
  const s = (time - 20) / 160; // 0..1

  let amami = clamp(75 - t * 45 + s * 15);
  let umami = clamp(50 + Math.sin(t * Math.PI) * 40 - Math.abs(s - 0.4) * 20);
  let kaori = clamp(35 + t * 55 + (1 - s) * 10);
  let shibumi = clamp(10 + t * 55 + s * 35);
  let koku = clamp(30 + s * 45 + t * 15);

  if (kyusu === "陶器") {
    umami += 10;
    koku += 8;
  } else if (kyusu === "磁器") {
    kaori += 12;
    shibumi -= 6;
  } else if (kyusu === "鉄瓶") {
    koku += 15;
    shibumi += 10;
    kaori -= 8;
  }

  return {
    amami: clamp(amami),
    umami: clamp(umami),
    kaori: clamp(kaori),
    shibumi: clamp(shibumi),
    koku: clamp(koku),
  };
}

function describeTaste(profile: TasteProfile, temp: number, time: number, kyusu: Kyusu) {
  const entries = Object.entries(profile) as [keyof TasteProfile, number][];
  const top = entries.sort((a, b) => b[1] - a[1])[0][0];

  const labels: Record<keyof TasteProfile, string> = {
    amami: "澄んだ甘みが主役の、優しい一杯",
    umami: "とろりとした旨味が舌に広がる、贅沢な一杯",
    kaori: "香り高く、鼻に抜ける余韻が印象的な一杯",
    shibumi: "きりりとした渋みが、輪郭を引き締める一杯",
    koku: "深いコクが余韻に残る、力強い一杯",
  };

  const speedNote =
    temp >= 85
      ? "高温抽出により、香りが力強く立ち上がります。"
      : temp <= 68
      ? "低温でじっくりと、繊細な甘みを引き出しています。"
      : "程よい温度で、バランスの取れた抽出です。";

  const timeNote =
    time >= 120
      ? "長い抽出時間が、コクと余韻の深さを生んでいます。"
      : time <= 45
      ? "短時間の抽出で、軽やかな口当たりに仕上がっています。"
      : "標準的な抽出時間で、素材の個性を引き出しています。";

  return `${labels[top]}。${speedNote}${timeNote}${kyusu}の質感が、味わい全体を包み込みます。`;
}

export default function TasteSimulator() {
  const [temp, setTemp] = useState(75);
  const [time, setTime] = useState(90);
  const [kyusu, setKyusu] = useState<Kyusu>("陶器");

  const profile = useMemo(() => computeProfile(temp, time, kyusu), [temp, time, kyusu]);
  const description = useMemo(
    () => describeTaste(profile, temp, time, kyusu),
    [profile, temp, time, kyusu]
  );

  return (
    <section id="simulator" className="relative bg-mist py-28 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Taste Simulator"
          title="味シミュレーター"
          titleEn="Design Your Own Cup"
          description="湯温・抽出時間・急須を変えることで、味わいがどのように変化するかをリアルタイムで体験してください。"
        />

        <div className="mt-20 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Controls */}
          <div className="space-y-12">
            <div>
              <div className="flex justify-between items-baseline mb-4">
                <label className="text-sm tracking-widest2 text-forest">湯温</label>
                <span className="font-mincho text-2xl text-gold-dark">{temp}℃</span>
              </div>
              <input
                type="range"
                min={60}
                max={95}
                value={temp}
                onChange={(e) => setTemp(Number(e.target.value))}
                className="w-full accent-forest h-1 slider"
              />
              <div className="flex justify-between text-[10px] text-stone mt-2">
                <span>60℃</span>
                <span>95℃</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-baseline mb-4">
                <label className="text-sm tracking-widest2 text-forest">抽出時間</label>
                <span className="font-mincho text-2xl text-gold-dark">{time}秒</span>
              </div>
              <input
                type="range"
                min={20}
                max={180}
                value={time}
                onChange={(e) => setTime(Number(e.target.value))}
                className="w-full accent-forest h-1"
              />
              <div className="flex justify-between text-[10px] text-stone mt-2">
                <span>20秒</span>
                <span>180秒</span>
              </div>
            </div>

            <div>
              <label className="text-sm tracking-widest2 text-forest block mb-4">急須</label>
              <div className="grid grid-cols-3 gap-3">
                {kyusuList.map((k) => (
                  <button
                    key={k.id}
                    onClick={() => setKyusu(k.id)}
                    className={`relative py-4 px-2 border text-center transition-all duration-400 ${
                      kyusu === k.id
                        ? "border-forest bg-forest text-washi shadow-soft"
                        : "border-forest/20 text-forest/70 hover:border-forest/50"
                    }`}
                  >
                    <span className="font-mincho text-sm">{k.id}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-stone mt-3 leading-6">
                {kyusuList.find((k) => k.id === kyusu)?.desc}
              </p>
            </div>
          </div>

          {/* Radar chart + description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-sm p-8 md:p-10 shadow-soft"
          >
            <RadarChart profile={profile} />
            <motion.p
              key={description}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center text-sm text-ink/70 leading-7 mt-6 font-mincho"
            >
              {description}
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
