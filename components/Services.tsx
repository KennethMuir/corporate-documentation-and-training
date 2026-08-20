"use client";

import { FileText, Layers3, ShieldCheck, GraduationCap } from "lucide-react";

const services = [
  {
    number: "01",
    icon: FileText,
    title: "Corporate Documentation",
    text: "Policies, procedures, reports, manuals, corporate records and institutional documents built with clarity and precision.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Documentation Systems",
    text: "Designing structured documentation frameworks that allow organizations to create, control, update and retrieve information.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Documentation Training",
    text: "Practical training that equips teams with the skills required to produce professional and consistent corporate documentation.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Standards & Governance",
    text: "Documentation governance, document control and standards designed to strengthen organizational accountability.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#f4f1eb] py-28 md:py-36">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-[.7fr_1.3fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="gold-line" />
              <span className="text-xs uppercase tracking-[.25em] text-black/45">
                What We Do
              </span>
            </div>

            <h2 className="display text-5xl leading-tight md:text-6xl">
              Structure your knowledge.
              <br />
              <span className="text-black/35">Strengthen your institution.</span>
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="service-card group bg-[#faf9f6] p-8 md:p-10"
                >
                  <div className="flex items-start justify-between">
                    <span className="service-number text-sm text-black/30">
                      {service.number}
                    </span>
                    <Icon
                      size={24}
                      strokeWidth={1}
                      className="text-[#b89a62]"
                    />
                  </div>

                  <h3 className="mt-16 text-xl font-medium">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-black/50">
                    {service.text}
                  </p>

                  <div className="mt-8 h-px w-0 bg-[#b89a62] transition-all duration-700 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
