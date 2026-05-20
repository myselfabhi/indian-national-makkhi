"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TricolorStrip } from "./Tricolor";

/**
 * Procedural "buzz" synth via WebAudio — no audio files required.
 * Layered sawtooth + tremolo approximating a fly buzz.
 */
function playBuzz(durationMs = 2200) {
  if (typeof window === "undefined") return;
  try {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new Ctx();
    const now = ctx.currentTime;
    const dur = durationMs / 1000;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0, now);
    master.gain.linearRampToValueAtTime(0.18, now + 0.15);
    master.gain.linearRampToValueAtTime(0.22, now + dur - 0.4);
    master.gain.linearRampToValueAtTime(0, now + dur);
    master.connect(ctx.destination);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1800;
    lp.Q.value = 4;
    lp.connect(master);

    const freqs = [180, 184, 372];
    freqs.forEach((f) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.frequency.setValueAtTime(f * 0.9, now);
      o.frequency.linearRampToValueAtTime(f * 1.15, now + dur * 0.5);
      o.frequency.linearRampToValueAtTime(f * 0.85, now + dur);
      const g = ctx.createGain();
      g.gain.value = 0.5;
      o.connect(g).connect(lp);
      o.start(now);
      o.stop(now + dur + 0.05);
    });

    const tremOsc = ctx.createOscillator();
    tremOsc.type = "sine";
    tremOsc.frequency.value = 22;
    const tremGain = ctx.createGain();
    tremGain.gain.value = 0.35;
    tremOsc.connect(tremGain).connect(master.gain);
    tremOsc.start(now);
    tremOsc.stop(now + dur + 0.05);

    setTimeout(() => ctx.close().catch(() => {}), durationMs + 200);
  } catch {
    /* noop */
  }
}

const FLY_PATH = [
  { x: "-15vw", y: "70vh", r: -10, s: 0.5 },
  { x: "30vw", y: "20vh", r: 25, s: 0.7 },
  { x: "70vw", y: "60vh", r: -15, s: 1.1 },
  { x: "20vw", y: "40vh", r: 35, s: 1.4 },
  { x: "55vw", y: "30vh", r: 0, s: 1.8 },
  { x: "50vw", y: "50vh", r: 0, s: 2.5 },
];

export default function Intro({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<"prompt" | "flying" | "done">("prompt");

  useEffect(() => {
    if (stage !== "flying") return;
    playBuzz(2400);
    const t = setTimeout(() => {
      setStage("done");
      setTimeout(onDone, 600);
    }, 2600);
    return () => clearTimeout(t);
  }, [stage, onDone]);

  const start = () => setStage("flying");

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-900"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          <div className="absolute inset-0 khadi-weave opacity-40" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(255,153,51,0.10), transparent 65%)",
            }}
          />
          <TricolorStrip className="absolute top-0 left-0 right-0 h-1.5" />
          <TricolorStrip className="absolute bottom-0 left-0 right-0 h-1.5" />

          {stage === "prompt" && (
            <motion.div
              className="relative z-10 text-center px-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="party-stamp mx-auto mb-8">
                Bharat · Est. 2026 · Reg. with ECI
              </div>
              <h1 className="text-5xl md:text-7xl font-black iridescent-text mb-3 tracking-tight">
                INDIAN NATIONAL MAKKHI
              </h1>
              <div className="text-khadi-200/50 text-xs tracking-[0.5em] uppercase mb-8">
                भारतीय राष्ट्रीय मक्खी · I · N · M
              </div>
              <p className="text-khadi-200/60 max-w-md mx-auto mb-10">
                A new party for a new Bharat. Sound on, please — our symbol is
                about to take flight.
              </p>
              <button onClick={start} className="btn-primary">
                <span>Enter the movement</span>
                <span aria-hidden>→</span>
              </button>
            </motion.div>
          )}

          {stage === "flying" && (
            <>
              <motion.div
                className="absolute"
                initial={{
                  left: FLY_PATH[0].x,
                  top: FLY_PATH[0].y,
                  rotate: FLY_PATH[0].r,
                  scale: FLY_PATH[0].s,
                  opacity: 0,
                }}
                animate={{
                  left: FLY_PATH.map((p) => p.x),
                  top: FLY_PATH.map((p) => p.y),
                  rotate: FLY_PATH.map((p) => p.r),
                  scale: FLY_PATH.map((p) => p.s),
                  opacity: [0, 1, 1, 1, 1, 1],
                }}
                transition={{
                  duration: 2.4,
                  ease: "easeInOut",
                  times: [0, 0.15, 0.35, 0.55, 0.8, 1],
                }}
                style={{ width: 80, height: 80, marginLeft: -40, marginTop: -40 }}
              >
                <FlySVG />
              </motion.div>

              <motion.div
                className="absolute bottom-10 left-0 right-0 text-center text-saffron/70 text-sm tracking-[0.4em] uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0.4, 1, 0.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                bzzzzzzzzz
              </motion.div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function FlySVG() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full drop-shadow-[0_0_20px_rgba(255,153,51,0.45)]"
    >
      <defs>
        <radialGradient id="wing" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd9a8" stopOpacity="0.6" />
          <stop offset="60%" stopColor="#ff9933" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#19a974" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="body" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2a2218" />
          <stop offset="80%" stopColor="#06070b" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="42" rx="22" ry="10" fill="url(#wing)">
        <animateTransform
          attributeName="transform"
          type="scale"
          values="1 1; 1 0.2; 1 1"
          dur="0.05s"
          repeatCount="indefinite"
          additive="sum"
        />
      </ellipse>
      <ellipse cx="68" cy="42" rx="22" ry="10" fill="url(#wing)">
        <animateTransform
          attributeName="transform"
          type="scale"
          values="1 1; 1 0.2; 1 1"
          dur="0.05s"
          repeatCount="indefinite"
          additive="sum"
        />
      </ellipse>
      <ellipse cx="50" cy="56" rx="14" ry="22" fill="url(#body)" />
      <circle cx="50" cy="36" r="10" fill="#0a0a0f" />
      <circle cx="46" cy="34" r="4" fill="#ff9933" />
      <circle cx="54" cy="34" r="4" fill="#ff9933" />
      <circle cx="46.5" cy="33" r="1.2" fill="#fff" opacity="0.85" />
      <circle cx="54.5" cy="33" r="1.2" fill="#fff" opacity="0.85" />
      <g stroke="#111118" strokeWidth="1.2" fill="none">
        <path d="M40 60 L28 72" />
        <path d="M40 66 L26 78" />
        <path d="M40 72 L30 84" />
        <path d="M60 60 L72 72" />
        <path d="M60 66 L74 78" />
        <path d="M60 72 L70 84" />
      </g>
    </svg>
  );
}
