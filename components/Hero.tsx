"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ChakraGlyph } from "./Tricolor";

const Makkhi3D = dynamic(() => import("./Makkhi3D"), { ssr: false });

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-12">
      <div className="absolute inset-0 khadi-weave opacity-50" />
      {/* Soft saffron + green corner washes */}
      <div className="absolute top-32 -left-32 w-[420px] h-[420px] rounded-full bg-saffron/15 blur-[120px]" />
      <div className="absolute bottom-10 -right-32 w-[420px] h-[420px] rounded-full bg-india-green/15 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div
            variants={item}
            className="party-stamp mb-6"
          >
            ECI Reg. No. INM/2026/01
          </motion.div>

          <motion.h1
            variants={item}
            className="font-black tracking-tight leading-[0.95]"
          >
            <span className="block text-[clamp(2.5rem,6vw,5.5rem)] text-khadi-100">
              भारत के लिए
            </span>
            <span className="block text-[clamp(3rem,8vw,7rem)] iridescent-text">
              Indian National
            </span>
            <span className="block text-[clamp(3rem,8vw,7rem)] iridescent-text">
              Makkhi.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-lg text-khadi-200/70 leading-relaxed"
          >
            A people&apos;s movement, not a high-command. We are workers,
            farmers, students, traders, and citizens who refuse to sit still
            while Bharat waits. Our symbol is the Makkhi — persistent, alert,
            and impossible to ignore.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <button className="btn-primary">
              Join the movement <span aria-hidden>→</span>
            </button>
            <button className="btn-green">
              <ChakraGlyph size={16} />
              Read our Sankalp
            </button>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-12 grid grid-cols-3 gap-6 max-w-lg border-t border-khadi-200/10 pt-6"
          >
            <Stat label="State units" value="28" />
            <Stat label="Members" value="14.2L+" />
            <Stat label="Mohalla swarms" value="3,200" />
          </motion.div>
        </motion.div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-square">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-saffron/20 via-khadi-200/10 to-india-green/20 blur-3xl animate-pulse-slow" />
            <div className="absolute inset-6 rounded-2xl khadi-card overflow-hidden party-ring">
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-khadi-200/55 z-10">
                <span>Party Symbol</span>
                <span className="text-saffron">Official</span>
              </div>
              <Makkhi3D scale={1.1} />
              <div className="absolute bottom-3 left-0 right-0 text-center text-[10px] tracking-[0.4em] uppercase text-khadi-200/60 z-10">
                The Makkhi
              </div>
            </div>
            <FloatingChip className="-top-2 -left-4" delay={0.4}>
              🪧 Allotted by ECI
            </FloatingChip>
            <FloatingChip className="top-1/3 -right-6" delay={0.7}>
              🇮🇳 Active in 28 states
            </FloatingChip>
            <FloatingChip className="-bottom-2 left-8" delay={1}>
              ✊ For every citizen
            </FloatingChip>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-2xl md:text-3xl font-black text-khadi-100">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-khadi-200/45 mt-1">
        {label}
      </div>
    </div>
  );
}

function FloatingChip({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 + delay, duration: 0.6 }}
      className={`absolute party-card rounded-full px-3 py-1.5 text-xs text-khadi-100 animate-float-slow ${className}`}
    >
      {children}
    </motion.div>
  );
}
