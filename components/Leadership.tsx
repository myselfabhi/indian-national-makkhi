"use client";

import { motion } from "framer-motion";

const leaders = [
  {
    name: "Smt. Asha Bhinbhinkar",
    role: "National President",
    state: "Maharashtra",
    bio: "Former panchayat sarpanch, lifelong social worker. Founding member.",
    initials: "AB",
    accent: "saffron",
  },
  {
    name: "Shri Vikram Patange",
    role: "General Secretary",
    state: "Bihar",
    bio: "Constitutional lawyer. Architect of the INM transparency ledger.",
    initials: "VP",
    accent: "green",
  },
  {
    name: "Dr. Meera Iyer",
    role: "Treasurer",
    state: "Karnataka",
    bio: "Chartered accountant. Believes every rupee belongs to the people.",
    initials: "MI",
    accent: "saffron",
  },
  {
    name: "Shri Arjun Khurana",
    role: "Chief Spokesperson",
    state: "Punjab",
    bio: "Journalist turned organiser. Speaks four languages, listens in eight.",
    initials: "AK",
    accent: "green",
  },
  {
    name: "Smt. Lakshmi Nair",
    role: "Yuva Morcha President",
    state: "Kerala",
    bio: "Climate scientist. Leads the 10-lakh youth karyakarta drive.",
    initials: "LN",
    accent: "saffron",
  },
  {
    name: "Shri Devraj Meena",
    role: "Kisan Morcha President",
    state: "Rajasthan",
    bio: "Third-generation farmer. Won the 2024 MSP movement on the ground.",
    initials: "DM",
    accent: "green",
  },
];

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <span className="eyebrow mb-4">National Working Committee</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-khadi-100 leading-[1.1]">
            The faces behind the <span className="saffron-text">buzz.</span>
          </h2>
          <p className="mt-5 text-khadi-200/65 max-w-xl">
            No dynasty. No high command. Every office-bearer is elected by the
            karyakartas of INM in an open, public process.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {leaders.map((l, i) => (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="khadi-card rounded-2xl p-6 flex gap-5 items-start"
            >
              <div
                className={`w-16 h-16 rounded-full grid place-items-center text-lg font-black shrink-0 ${
                  l.accent === "saffron"
                    ? "bg-saffron/15 text-saffron border border-saffron/40"
                    : "bg-india-green/15 text-india-500 border border-india-green/40"
                }`}
              >
                {l.initials}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-[0.3em] text-khadi-200/55">
                  {l.role}
                </div>
                <div className="font-bold text-khadi-100 mt-1">{l.name}</div>
                <div className="text-xs text-khadi-200/45">{l.state}</div>
                <p className="text-sm text-khadi-200/70 mt-3 leading-relaxed">
                  {l.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
