"use client";

const slogans = [
  "जय हिंद · जय भिनभिन",
  "Buzz Bharat, Bharat Buzz Karega",
  "हर बूथ · हर मक्खी · हर वोट",
  "Sab Ka Saath · Sab Ki Buzz",
  "एक देश · एक आवाज़ · एक भिनभिन",
  "Roti · Kapda · Wi-Fi",
  "किसान पहले · नौजवान पहले · नागरिक पहले",
];

export default function Marquee() {
  const doubled = [...slogans, ...slogans];
  return (
    <div className="relative overflow-hidden border-y border-khadi-200/10 bg-ink-800/60 py-5">
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {doubled.map((w, i) => (
          <span
            key={i}
            className="text-xl md:text-3xl font-black tracking-tight text-khadi-200/20 flex items-center gap-12"
          >
            {w}
            <span className="text-saffron/50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
