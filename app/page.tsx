import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Training from "@/components/Training";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <section id="about" className="bg-[#faf9f6] py-24 md:py-32">
        <div className="container">
          <div className="grid gap-12 md:grid-cols-[.7fr_1.3fr]">
            <div>
              <span className="text-xs uppercase tracking-[.25em] text-black/35">
                The Documentation Question
              </span>
            </div>

            <div>
              <h2 className="display text-4xl leading-tight md:text-6xl">
                What happens to an organization when the knowledge inside it
                exists only in people's heads?
              </h2>

              <p className="mt-8 max-w-2xl text-base leading-8 text-black/50">
                Processes become inconsistent. Decisions become difficult to
                trace. Employees leave with knowledge that was never captured.
                And institutions spend valuable time recreating information
                they already possessed.
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-black/50">
                We help organizations turn knowledge into structured,
                accessible and enduring institutional documentation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee bg-black py-5 text-white">
        <div className="marquee-track">
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            DOCUMENTATION
          </span>
          <span className="text-[#b89a62]">?</span>
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            TRAINING
          </span>
          <span className="text-[#b89a62]">?</span>
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            GOVERNANCE
          </span>
          <span className="text-[#b89a62]">?</span>
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            INSTITUTIONAL KNOWLEDGE
          </span>
          <span className="text-[#b89a62]">?</span>

          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            DOCUMENTATION
          </span>
          <span className="text-[#b89a62]">?</span>
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            TRAINING
          </span>
          <span className="text-[#b89a62]">?</span>
          <span className="mx-8 text-xs uppercase tracking-[.35em] text-white/50">
            GOVERNANCE
          </span>
          <span className="text-[#b89a62]">?</span>
        </div>
      </div>

      <Services />

      <section className="bg-[#f4f1eb] pb-28 md:pb-36">
        <div className="container">
          <div className="grid border-y border-black/10 py-16 sm:grid-cols-3">
            <div className="border-b border-black/10 pb-8 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-10">
              <div className="display text-5xl">01</div>
              <p className="mt-4 text-xs uppercase tracking-[.18em] text-black/40">
                Clarity
              </p>
            </div>

            <div className="border-b border-black/10 py-8 sm:border-b-0 sm:border-r sm:px-10 sm:py-0">
              <div className="display text-5xl">02</div>
              <p className="mt-4 text-xs uppercase tracking-[.18em] text-black/40">
                Consistency
              </p>
            </div>

            <div className="pt-8 sm:pl-10 sm:pt-0">
              <div className="display text-5xl">03</div>
              <p className="mt-4 text-xs uppercase tracking-[.18em] text-black/40">
                Continuity
              </p>
            </div>
          </div>
        </div>
      </section>

      <Process />

      <Training />

      <CTA />

      <Footer />
    </main>
  );
}
