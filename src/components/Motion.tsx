"use client";
import { useState, useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { remaining } from "@/lib/date";
export function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduce ? undefined : { opacity: [0.6, 1], y: [14, 0] }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}
export function Countdown({ start }: { start: string }) {
  const [parts, set] = useState<number[]>();
  useEffect(() => {
    const tick = () => {
      const next = remaining(start, Date.now());
      set(next);
      if (!next.some(Boolean)) clearInterval(id);
    };
    const id = setInterval(tick, 1000);
    tick();
    return () => clearInterval(id);
  }, [start]);
  return (
    <div id="countdown">
      <h2 className="script max-w-[75cqw]">
        {parts && !parts.some(Boolean)
          ? "The celebration has begun"
          : "Counting Down the Days"}
      </h2>
      <div className="grid w-full grid-cols-4" role="timer">
        {["Days", "Hours", "Minutes", "Seconds"].map((unit, i) => (
          <div key={unit}>
            <span className="display block text-[9cqw]">
              {String(parts?.[i] ?? "–").padStart(2, "0")}
            </span>
            <span className="label !text-[2.3cqw] !tracking-normal">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
