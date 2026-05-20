"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { ChakraGlyph } from "./Tricolor";

const stats = [
  { label: "registered members", value: 1420000, suffix: "+" },
  { label: "state & UT units", value: 36, suffix: "" },
  { label: "rallies in 2026", value: 312, suffix: "" },
  { label: "candidates fielded", value: 437, suffix: "" },
];

function AnimatedCount({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1400, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(to);
    return spring.on("change", (v) => {
      if (ref.current) {
        const formatted =
          to % 1 === 0
            ? Math.floor(v).toLocaleString("en-IN")
            : v.toFixed(2);
        ref.current.textContent = formatted + suffix;
      }
    });
  }, [inView, mv, spring, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="khadi-card party-ring rounded-2xl p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -left-16 -bottom-16 w-72 h-72 text-india-green/10 animate-spin-slow">
            <ChakraGlyph size={288} />
          </div>
          <div className="relative">
            <div className="text-center mb-10">
              <span className="eyebrow">The movement, in numbers</span>
            </div>
            <div className="grid md:grid-cols-4 gap-10">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="text-center md:text-left"
                >
                  <div className="text-5xl md:text-6xl font-black text-khadi-100 leading-none">
                    <AnimatedCount to={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-3 text-[10px] uppercase tracking-[0.3em] text-khadi-200/55">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
