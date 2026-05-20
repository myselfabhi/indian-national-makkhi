"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
  {
    q: "Why is the party called Indian National Makkhi?",
    a: "Because Bharat already has enough quiet parties. The Makkhi is loud, alert, and impossible to ignore — and it appears wherever injustice tries to settle. Naam mein hi neeyat hai.",
  },
  {
    q: "Is INM registered with the Election Commission of India?",
    a: "Yes. INM is a registered political party under the Representation of the People Act, 1951. Our election symbol — the Makkhi — was allotted in our founding cycle.",
  },
  {
    q: "How are candidates chosen?",
    a: "Every Karyakarta votes in open internal primaries that are live-streamed. No tickets sold, no surnames inherited. If you can build a swarm in your constituency, you can stand for INM.",
  },
  {
    q: "Where does the funding come from?",
    a: "Small-ticket voluntary contributions from individual citizens through compliant channels, plus our publicly listed Daata tier. Every rupee is on the live transparency dashboard.",
  },
  {
    q: "How do I volunteer in my city?",
    a: "Sign up as a Samarthak or Karyakarta on this page. Your nearest mohalla swarm coordinator will reach out within 48 hours — usually with chai.",
  },
  {
    q: "What is INM&apos;s position on coalitions?",
    a: "We will work with anyone who signs our five-point Sankalp on transparency, primaries, MSP, healthcare, and education — and walk away from anyone who does not.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="eyebrow mx-auto">Frequently asked</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-khadi-100">
            Sawaal? <span className="saffron-text">Hum yahin hain.</span>
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.button
                key={i}
                onClick={() => setOpen(isOpen ? null : i)}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="w-full text-left khadi-card rounded-xl px-6 py-5 hover:border-saffron/40 transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="font-semibold text-khadi-100"
                    dangerouslySetInnerHTML={{ __html: f.q }}
                  />
                  <span
                    className={`text-saffron text-xl transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    height: isOpen ? "auto" : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden text-khadi-200/65 text-sm"
                >
                  <p className="pt-4" dangerouslySetInnerHTML={{ __html: f.a }} />
                </motion.div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
