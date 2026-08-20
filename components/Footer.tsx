export default function Footer() {
  return (
    <footer className="bg-[#090909] py-14 text-white">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[1fr_auto_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b89a62] text-sm text-[#b89a62]">
                N
              </span>

              <span className="text-sm font-semibold tracking-[.18em]">
                NEXUS DOCUMENTATION
              </span>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/35">
              Corporate documentation, documentation systems and professional
              training for organizations that take institutional knowledge
              seriously.
            </p>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[.2em] text-white/40">
              Explore
            </h4>

            <div className="mt-5 space-y-3 text-sm text-white/60">
              <a className="block hover:text-white" href="#about">About</a>
              <a className="block hover:text-white" href="#services">Services</a>
              <a className="block hover:text-white" href="#training">Training</a>
              <a className="block hover:text-white" href="#process">Process</a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[.2em] text-white/40">
              Contact
            </h4>

            <div className="mt-5 space-y-3 text-sm text-white/60">
              <p>Nairobi, Kenya</p>
              <a
                href="mailto:hello@nexusdocumentation.com"
                className="block hover:text-white"
              >
                hello@nexusdocumentation.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6 text-xs text-white/25">
          � {new Date().getFullYear()} Nexus Documentation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
