"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    name: "Samarthak",
    en: "Supporter",
    price: "Free",
    blurb: "Stand with the movement.",
    features: [
      "Digital INM membership card",
      "Weekly Buzz newsletter",
      "Local mohalla swarm invites",
      "Voter-list verification help",
    ],
    cta: "Sign the pledge",
    highlight: false,
  },
  {
    name: "Karyakarta",
    en: "Active worker",
    price: "₹100",
    suffix: "/ year",
    blurb: "The backbone of every booth.",
    features: [
      "Everything in Samarthak",
      "Booth-level training + kit",
      "Door-to-door campaign app",
      "Priority rally credentials",
      "Vote in candidate primaries",
    ],
    cta: "Become a Karyakarta",
    highlight: true,
  },
  {
    name: "Daata",
    en: "Donor",
    price: "₹2,500+",
    suffix: "voluntary",
    blurb: "Fund the people&apos;s movement.",
    features: [
      "Public donor wall (or anonymous)",
      "Quarterly transparency report",
      "Invite to the National Conclave",
      "Statutory 80GGC tax receipt",
    ],
    cta: "Donate to INM",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="join" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="eyebrow mx-auto">Three ways to join</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-black tracking-tight text-khadi-100">
            Stand. Serve. <span className="saffron-text">Or sustain.</span>
          </h2>
          <p className="mt-5 text-khadi-200/65">
            Every member has equal voice in INM. No surnames inherited, no
            tickets sold.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-2xl p-8 khadi-card ${
                t.highlight ? "party-ring border-saffron/40" : ""
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest bg-saffron text-ink-900 px-3 py-1 rounded-full font-bold">
                  Most chosen
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <h3 className="text-xl font-bold text-khadi-100">{t.name}</h3>
                <span className="text-[10px] uppercase tracking-widest text-khadi-200/45">
                  {t.en}
                </span>
              </div>
              <p
                className="text-khadi-200/60 text-sm mt-1"
                dangerouslySetInnerHTML={{ __html: t.blurb }}
              />
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-5xl font-black saffron-text">
                  {t.price}
                </span>
                {t.suffix && (
                  <span className="text-khadi-200/45 text-xs">{t.suffix}</span>
                )}
              </div>
              <ul className="mt-7 space-y-3 text-sm text-khadi-200/75">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="text-india-300 mt-0.5">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full justify-center ${
                  t.highlight ? "btn-primary" : "btn-green"
                }`}
              >
                {t.cta}
              </button>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-[11px] text-khadi-200/35 mt-8 max-w-2xl mx-auto">
          INM is a registered political party under the Representation of the
          People Act, 1951. All contributions are voluntary and processed via
          compliant Electoral Trust channels.
        </p>
      </div>
    </section>
  );
}
