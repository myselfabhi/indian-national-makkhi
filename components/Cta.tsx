"use client";

import { motion } from "framer-motion";
import { ChakraGlyph, TricolorStrip } from "./Tricolor";

export default function Cta() {
  return (
    <section className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative khadi-card party-ring rounded-2xl p-12 md:p-16 text-center overflow-hidden"
        >
          <TricolorStrip className="absolute top-0 left-0 right-0 h-1" />
          <TricolorStrip className="absolute bottom-0 left-0 right-0 h-1" />
          <div className="absolute -inset-32 opacity-50 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255,153,51,0.18), transparent 60%)",
            }}
          />
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-72 h-72 text-saffron/5 animate-spin-slow">
            <ChakraGlyph size={288} />
          </div>
          <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-72 h-72 text-india-green/5 animate-spin-slow">
            <ChakraGlyph size={288} />
          </div>

          <div className="relative">
            <div className="party-stamp mx-auto mb-6">
              Lok Sabha 2029 · For Bharat
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight max-w-3xl mx-auto leading-tight text-khadi-100">
              Vote for the <span className="saffron-text">Makkhi.</span>
            </h2>
            <p className="mt-6 text-khadi-200/65 max-w-xl mx-auto">
              Bharat does not need another sleeping party. It needs a movement
              that refuses to let governance go to sleep. That movement is the
              Indian National Makkhi.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button className="btn-primary">Join the movement</button>
              <button className="btn-green">Donate to INM</button>
            </div>
            <p className="mt-8 text-[10px] uppercase tracking-widest text-khadi-200/35">
              Issued by the Indian National Makkhi · 12 Buzz Marg, New Delhi
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
