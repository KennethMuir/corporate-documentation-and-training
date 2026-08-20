"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;

      const y = window.scrollY;

      heroRef.current.style.setProperty(
        "--hero-shift",
        `${Math.min(y * 0.18, 120)}px`
      );
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero-grid relative flex min-h-screen items-center overflow-hidden bg-[#090909] text-white"
    >
      <div
        className="absolute inset-0"
        style={{
          transform: "translateY(var(--hero-shift, 0px))",
        }}
      >
        <div className="parallax-orb left-[8%] top-[25%] h-48 w-48 border border-[#b89a62]/20" />
        <div className="parallax-orb right-[10%] top-[20%] h-72 w-72 border border-white/5" />

        <div className="absolute right-[12%] bottom-[15%] h-[320px] w-[220px] rotate-[12deg] border border-[#b89a62]/20">
          <div className="absolute inset-5 border border-white/10" />
          <div className="absolute left-8 right-8 top-16 h-px bg-[#b89a62]/40" />
          <div className="absolute left-8 right-16 top-24 h-px bg-white/10" />
          <div className="absolute left-8 right-12 top-32 h-px bg-white/10" />
          <div className="absolute left-8 right-20 top-40 h-px bg-white/10" />
        </div>
      </div>

      <div className="container relative z-10 pt-28 pb-24">
        <div className="max-w-5xl">
          <div className="reveal mb-8 flex items-center gap-4">
            <div className="gold-line" />
            <span className="text-xs uppercase tracking-[.3em] text-white/50">
              Corporate Documentation & Training
            </span>
          </div>

          <h1 className="display reveal max-w-5xl text-6xl leading-[.94] sm:text-7xl md:text-8xl lg:text-[110px]">
            Documentation
            <br />
            <span className="text-gold">That Builds</span>
            <br />
            Institutions.
          </h1>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="max-w-xl text-base leading-8 text-white/55 md:text-lg">
              We help organizations transform knowledge into structured,
              professional and enduring documentation systems � while training
              the people responsible for maintaining them.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#training"
                className="group flex items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-semibold text-black transition hover:bg-[#b89a62] hover:text-white"
              >
                Explore Training
                <ArrowUpRight
                  size={17}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/20 px-6 py-4 text-sm text-white transition hover:border-[#b89a62] hover:text-[#b89a62]"
              >
                Our Services
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 flex items-center gap-3 text-white/35">
          <ArrowDown size={16} className="animate-bounce" />
          <span className="text-[10px] uppercase tracking-[.3em]">
            Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
