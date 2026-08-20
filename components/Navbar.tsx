"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Training", "#training"],
    ["Process", "#process"],
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto mt-4 w-[calc(100%-32px)] max-w-[1240px] rounded-full border border-white/10 bg-black/75 px-5 py-3 text-white backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b89a62] text-sm text-[#b89a62]">
              N
            </span>
            <span className="hidden text-sm font-semibold tracking-[.18em] sm:block">
              NEXUS DOCUMENTATION
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-xs uppercase tracking-[.14em] text-white/65 transition hover:text-white"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-[#b89a62] hover:text-white"
            >
              Contact
              <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/10 pt-5 pb-3 md:hidden">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm uppercase tracking-wider text-white/70"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-black"
            >
              Contact Us
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
