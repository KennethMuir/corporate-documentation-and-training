import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#b89a62] py-28 text-black md:py-40">
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-black/10" />
      <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full border border-black/10" />

      <div className="container relative">
        <div className="max-w-5xl">
          <span className="text-xs font-semibold uppercase tracking-[.3em] text-black/50">
            Build Better Documentation
          </span>

          <h2 className="display mt-8 text-5xl leading-[.95] md:text-8xl">
            Strong institutions
            <br />
            document well.
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-black/60">
            Talk to us about corporate documentation, documentation systems
            or professional training for your organization.
          </p>

          <a
            href="mailto:hello@nexusdocumentation.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-black px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-black"
          >
            Start a Conversation
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
