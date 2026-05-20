"use client";

import { motion } from "framer-motion";

const rallies = [
  {
    date: "07 Jun 2026",
    city: "Lucknow",
    state: "Uttar Pradesh",
    venue: "Ramabai Ambedkar Maidan",
    title: "Mahā Garjana Rally",
    crowd: "1,50,000 expected",
  },
  {
    date: "21 Jun 2026",
    city: "Patna",
    state: "Bihar",
    venue: "Gandhi Maidan",
    title: "Kisan Sankalp Sabha",
    crowd: "80,000 expected",
  },
  {
    date: "12 Jul 2026",
    city: "Mumbai",
    state: "Maharashtra",
    venue: "Shivaji Park",
    title: "Yuva Bhinbhin",
    crowd: "60,000 expected",
  },
  {
    date: "02 Aug 2026",
    city: "Chennai",
    state: "Tamil Nadu",
    venue: "YMCA Ground, Nandanam",
    title: "Dakshin Awaaz",
    crowd: "45,000 expected",
  },
];

const press = [
  {
    tag: "Press Note",
    date: "15 May 2026",
    title:
      "INM moves Election Commission for full live-streaming of all candidate primaries.",
  },
  {
    tag: "Statement",
    date: "10 May 2026",
    title:
      "On the floods in Assam: INM commits ₹2 crore from the People&apos;s Fund and 1,200 volunteers.",
  },
  {
    tag: "Press Note",
    date: "01 May 2026",
    title:
      "International Labour Day — INM publishes its 12-point charter for gig and platform workers.",
  },
];

export default function Rallies() {
  return (
    <section id="rallies" className="relative py-28 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <span className="eyebrow mb-4">On the ground</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-black tracking-tight text-khadi-100 leading-[1.1]">
            Upcoming <span className="saffron-text">rallies</span> &amp;
            sabhas.
          </h2>
          <p className="mt-5 text-khadi-200/65 max-w-xl">
            Come listen. Come question. Come decide. Every INM rally is open to
            press, citizens, and rival workers alike.
          </p>

          <div className="mt-10 space-y-3">
            {rallies.map((r, i) => (
              <motion.div
                key={r.date + r.city}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="khadi-card rounded-xl p-5 flex flex-wrap items-center gap-5 hover:border-saffron/40 transition"
              >
                <div className="text-center w-20 shrink-0 border-r border-khadi-200/15 pr-5">
                  <div className="text-[10px] uppercase tracking-widest text-khadi-200/55">
                    {r.date.split(" ")[1]}
                  </div>
                  <div className="text-3xl font-black text-saffron leading-none mt-1">
                    {r.date.split(" ")[0]}
                  </div>
                  <div className="text-[10px] text-khadi-200/55 mt-1">
                    {r.date.split(" ")[2]}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-khadi-100">{r.title}</div>
                  <div className="text-sm text-khadi-200/65">
                    {r.venue} · {r.city}, {r.state}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-khadi-200/45">
                    Audience
                  </div>
                  <div className="text-sm font-semibold text-india-300">
                    {r.crowd}
                  </div>
                </div>
                <button className="btn-ghost !py-2 !px-3 text-xs">RSVP →</button>
              </motion.div>
            ))}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <span className="eyebrow mb-4">From the press room</span>
          <h3 className="mt-3 text-2xl md:text-3xl font-black tracking-tight text-khadi-100">
            Latest statements
          </h3>

          <ul className="mt-8 space-y-4">
            {press.map((p, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="khadi-card rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase tracking-widest text-saffron">
                    {p.tag}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-khadi-200/40">
                    {p.date}
                  </span>
                </div>
                <p
                  className="text-khadi-100/90 text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: p.title }}
                />
                <a className="mt-3 inline-flex items-center gap-1 text-xs text-india-300 hover:text-saffron transition">
                  Read full statement →
                </a>
              </motion.li>
            ))}
          </ul>

          <button className="btn-ghost mt-6 w-full justify-center">
            Visit the Press Room
          </button>
        </aside>
      </div>
    </section>
  );
}
