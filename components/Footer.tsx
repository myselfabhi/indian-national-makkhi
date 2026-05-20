import { TricolorStrip } from "./Tricolor";

export default function Footer() {
  const cols = [
    {
      title: "The Party",
      links: ["Manifesto 2029", "Sankalp", "Leadership", "State Units", "Constitution"],
    },
    {
      title: "Movement",
      links: ["Rally Calendar", "Mohalla Swarms", "Volunteer", "Donate", "Yuva Morcha"],
    },
    {
      title: "Transparency",
      links: ["Donor Ledger", "Audit Reports", "ECI Filings", "Promise Tracker"],
    },
    {
      title: "Press & Legal",
      links: ["Press Room", "Privacy", "Terms", "Whistleblow", "Contact"],
    },
  ];
  return (
    <footer className="relative border-t border-khadi-200/10 mt-20 px-6 pt-16 pb-10">
      <TricolorStrip className="absolute top-0 left-0 right-0 h-1" />
      <div className="max-w-7xl mx-auto grid md:grid-cols-6 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-saffron via-khadi-200 to-india-green flex items-center justify-center ring-2 ring-saffron/30">
              <span className="text-ink-900 font-black">🪰</span>
            </div>
            <div className="leading-tight">
              <div className="font-black text-base tracking-tight text-khadi-100">
                Indian National Makkhi
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-khadi-200/45">
                भारतीय राष्ट्रीय मक्खी
              </div>
            </div>
          </div>
          <p className="text-sm text-khadi-200/55 max-w-xs leading-relaxed">
            A people&apos;s party for a Bharat that refuses to sit still.
            Persistent, principled, and accountable to every citizen.
          </p>
          <p className="text-[11px] text-khadi-200/40 mt-4 leading-relaxed">
            Headquarters · 12, Buzz Marg, New Delhi 110001
            <br />
            ECI Reg. No. INM/2026/01 · Symbol: The Makkhi
          </p>
          <div className="mt-6 flex gap-3">
            {["X", "YT", "IG", "WA"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-full party-card flex items-center justify-center text-xs text-khadi-100 hover:border-saffron/40 hover:text-saffron transition"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-[10px] uppercase tracking-[0.3em] text-saffron/80 mb-4">
              {c.title}
            </div>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="text-khadi-200/70 hover:text-saffron transition"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-khadi-200/10 flex flex-wrap items-center justify-between gap-4 text-xs text-khadi-200/40">
        <span>
          © {new Date().getFullYear()} Indian National Makkhi · Jai Hind, Jai
          Bhinbhin
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-india-green animate-pulse" />
          Live in 28 states &amp; 8 union territories
        </span>
      </div>
    </footer>
  );
}
