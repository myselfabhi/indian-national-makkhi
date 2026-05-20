"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    title: "Rozgar aur Udyam",
    en: "Jobs & Enterprise",
    body: "A National Skills Mission, single-slab GST, 30-day MSME loan guarantee, and a true startup visa.",
    icon: "💼",
  },
  {
    title: "Kisan Pehle",
    en: "Farmer First",
    body: "Legal MSP, climate-resilient seed banks, and direct krishi-mandi access via a unified digital exchange.",
    icon: "🌾",
  },
  {
    title: "Shiksha aur Yuva",
    en: "Education & Youth",
    body: "Free school + college for every child, ten-lakh youth fellowships, and mother-tongue first instruction.",
    icon: "📚",
  },
  {
    title: "Swasthya Suraksha",
    en: "Universal Healthcare",
    body: "Hive Health Card — universal coverage up to ₹10 lakh, free at the point of care.",
    icon: "🩺",
  },
  {
    title: "Naari Shakti",
    en: "Women & Safety",
    body: "30% reserved candidate tickets, fast-track courts, and a 24×7 Suraksha helpline staffed by women officers.",
    icon: "🪷",
  },
  {
    title: "Paardarshita",
    en: "Transparency",
    body: "Live public ledger of every rupee, time-stamped file movement, and minister-level open dashboards.",
    icon: "🔍",
  },
];

export default function Features() {
  return (
    <section id="manifesto" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-14"
        >
          <span className="eyebrow mb-4">Six Pillars · Manifesto 2029</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-khadi-100 leading-[1.1]">
            What the <span className="saffron-text">Indian National Makkhi</span>{" "}
            stands for.
          </h2>
          <p className="mt-5 text-khadi-200/65 max-w-xl">
            Six promises, written in plain language, tracked in public, and
            measured every quarter. No 400-page PDF buried on a website.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pillars.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group relative khadi-card rounded-2xl p-7 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-saffron via-khadi-200 to-india-green opacity-70" />
              <div className="text-3xl mb-5">{f.icon}</div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-khadi-200/50">
                {f.en}
              </div>
              <h3 className="text-xl font-bold mt-1 text-khadi-100">{f.title}</h3>
              <p className="text-khadi-200/65 text-sm mt-3 leading-relaxed">
                {f.body}
              </p>
              <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-saffron opacity-0 group-hover:opacity-100 transition">
                Read the policy paper <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button className="btn-primary">
            Download full manifesto (PDF)
          </button>
          <button className="btn-ghost">View live promise tracker</button>
        </div>
      </div>
    </section>
  );
}
