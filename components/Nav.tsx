"use client";

import { motion } from "framer-motion";
import { TricolorStrip } from "./Tricolor";

export default function Nav() {
  return (
    <>
      <TricolorStrip className="fixed top-0 left-0 right-0 h-1 z-[60]" />
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="fixed top-1 left-0 right-0 z-50 px-6 py-3"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between party-card rounded-xl px-5 py-3">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron via-khadi-200 to-india-green flex items-center justify-center ring-2 ring-saffron/30">
              <span className="text-ink-900 font-black text-base">🪰</span>
            </div>
            <div className="leading-tight">
              <div className="font-black text-base tracking-tight text-khadi-100">
                Indian National Makkhi
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-khadi-200/45">
                भारतीय राष्ट्रीय मक्खी
              </div>
            </div>
          </a>
          <div className="hidden lg:flex items-center gap-7 text-sm text-khadi-100/75">
            <a className="hover:text-saffron transition" href="#sankalp">
              Sankalp
            </a>
            <a className="hover:text-saffron transition" href="#manifesto">
              Manifesto
            </a>
            <a className="hover:text-saffron transition" href="#leadership">
              Leadership
            </a>
            <a className="hover:text-saffron transition" href="#rallies">
              Rallies
            </a>
            <a className="hover:text-saffron transition" href="#join">
              Join
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button className="btn-ghost !py-2 !px-3 text-xs hidden md:inline-flex">
              Donate
            </button>
            <button className="btn-primary !py-2 !px-4 text-xs">Become a Karyakarta</button>
          </div>
        </div>
      </motion.nav>
    </>
  );
}
