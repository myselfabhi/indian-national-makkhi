"use client";

import { motion } from "framer-motion";
import { ChakraGlyph, TricolorStrip } from "./Tricolor";

const pledges = [
  "We will serve every citizen, irrespective of caste, creed, faith, or constituency.",
  "We will publish every rupee received and every rupee spent.",
  "We will choose candidates by open primary, not by silence in a closed room.",
  "We will speak the truth, even when it costs us a seat.",
  "We will never go to sleep on the work of the people of Bharat.",
];

export default function Sankalp() {
  return (
    <section id="sankalp" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative khadi-card party-ring rounded-2xl p-10 md:p-14 overflow-hidden"
        >
          <TricolorStrip className="absolute top-0 left-0 right-0 h-1" />
          <div className="absolute -right-20 -top-20 w-72 h-72 text-saffron/10 animate-spin-slow">
            <ChakraGlyph size={288} />
          </div>

          <div className="relative">
            <div className="chakra-divider mb-8">
              <ChakraGlyph size={18} className="text-saffron" />
              <span className="text-xs uppercase tracking-[0.4em] text-saffron">
                Party Sankalp · The Pledge
              </span>
              <ChakraGlyph size={18} className="text-india-green" />
            </div>

            <h2 className="font-black tracking-tight text-4xl md:text-5xl text-khadi-100 leading-tight max-w-3xl">
              We, the workers of the{" "}
              <span className="saffron-text">Indian National Makkhi</span>,
              solemnly affirm —
            </h2>

            <ol className="mt-10 space-y-5 max-w-3xl">
              {pledges.map((p, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="flex gap-4 text-khadi-100/85 text-base md:text-lg leading-relaxed"
                >
                  <span className="text-saffron font-black w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{p}</span>
                </motion.li>
              ))}
            </ol>

            <div className="mt-10 pt-8 border-t border-khadi-200/10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-khadi-200/45">
                  Signed at
                </div>
                <div className="font-display text-lg text-khadi-100">
                  12, Buzz Marg, New Delhi · Republic Day, 2026
                </div>
              </div>
              <div className="party-stamp">Jai Hind · Jai Bhinbhin</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
