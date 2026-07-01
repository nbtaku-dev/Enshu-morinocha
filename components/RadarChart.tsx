"use client";

import { motion } from "framer-motion";
import { TasteProfile } from "@/lib/data";

const AXES: { key: keyof TasteProfile; label: string }[] = [
  { key: "amami", label: "甘味" },
  { key: "umami", label: "旨味" },
  { key: "kaori", label: "香り" },
  { key: "shibumi", label: "渋味" },
  { key: "koku", label: "コク" },
];

const SIZE = 320;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 48;
const LEVELS = 4;

function pointFor(index: number, value: number) {
  const angle = (Math.PI * 2 * index) / AXES.length - Math.PI / 2;
  const r = (value / 100) * RADIUS;
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  };
}

function labelPoint(index: number) {
  const angle = (Math.PI * 2 * index) / AXES.length - Math.PI / 2;
  const r = RADIUS + 28;
  return {
    x: CENTER + r * Math.cos(angle),
    y: CENTER + r * Math.sin(angle),
  };
}

export default function RadarChart({ profile }: { profile: TasteProfile }) {
  const points = AXES.map((axis, i) => pointFor(i, profile[axis.key]));
  const path =
    points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") + " Z";

  return (
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full h-full max-w-md mx-auto">
      {/* Grid rings */}
      {Array.from({ length: LEVELS }).map((_, ring) => {
        const ringPoints = AXES.map((_, i) =>
          pointFor(i, ((ring + 1) / LEVELS) * 100)
        );
        const ringPath =
          ringPoints.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ") +
          " Z";
        return (
          <path
            key={ring}
            d={ringPath}
            fill="none"
            stroke="#C6A96A"
            strokeOpacity={0.15}
            strokeWidth={1}
          />
        );
      })}

      {/* Axis lines */}
      {AXES.map((_, i) => {
        const p = pointFor(i, 100);
        return (
          <line
            key={i}
            x1={CENTER}
            y1={CENTER}
            x2={p.x}
            y2={p.y}
            stroke="#C6A96A"
            strokeOpacity={0.15}
            strokeWidth={1}
          />
        );
      })}

      {/* Data area */}
      <motion.path
        d={path}
        fill="#C6A96A"
        fillOpacity={0.22}
        stroke="#C6A96A"
        strokeWidth={2}
        animate={{ d: path }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Data points */}
      {points.map((p, i) => (
        <motion.circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={3.5}
          fill="#F8F6F2"
          stroke="#C6A96A"
          strokeWidth={2}
          animate={{ cx: p.x, cy: p.y }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}

      {/* Labels */}
      {AXES.map((axis, i) => {
        const p = labelPoint(i);
        return (
          <text
            key={axis.key}
            x={p.x}
            y={p.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-forest-dark"
            fontSize={13}
            fontFamily="'Shippori Mincho', serif"
          >
            {axis.label}
          </text>
        );
      })}
    </svg>
  );
}
