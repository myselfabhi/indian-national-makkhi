"use client";

import { useState } from "react";
import Intro from "@/components/Intro";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Sankalp from "@/components/Sankalp";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Leadership from "@/components/Leadership";
import Rallies from "@/components/Rallies";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Page() {
  const [introDone, setIntroDone] = useState(false);
  void introDone;

  return (
    <main className="relative">
      <Intro onDone={() => setIntroDone(true)} />
      <Nav />
      <Hero />
      <Marquee />
      <Sankalp />
      <Features />
      <Stats />
      <Leadership />
      <Rallies />
      <Pricing />
      <Faq />
      <Cta />
      <Footer />
    </main>
  );
}
