"use client";

const stages = [
  ["01", "DISCOVER", "Understand the organization, its knowledge and its documentary needs."],
  ["02", "STRUCTURE", "Create a clear architecture for information, policies and procedures."],
  ["03", "DOCUMENT", "Translate institutional knowledge into professional documentation."],
  ["04", "STANDARDIZE", "Establish consistency across departments, teams and operations."],
  ["05", "TRAIN", "Equip people with the skills to create and maintain documentation."],
  ["06", "GOVERN", "Keep documentation accurate, controlled, accessible and useful."],
];

export default function Process() {
  return (
    <section id="process" className="overflow-hidden bg-[#111] py-28 text-white md:py-36">
      <div className="container">
        <div className="mb-20 max-w-3xl">
          <div className="mb-6 flex items-center gap-3">
            <div className="gold-line" />
            <span className="text-xs uppercase tracking-[.25em] text-white/40">
              Our Method
            </span>
          </div>

          <h2 className="display text-5xl leading-tight md:text-7xl">
            From knowledge
            <br />
            to <span className="text-gold">institutional memory.</span>
          </h2>
        </div>

        <div className="border-t border-white/10">
          {stages.map(([number, title, description]) => (
            <div
              key={number}
              className="group grid gap-6 border-b border-white/10 py-9 transition hover:bg-white/[.025] md:grid-cols-[100px_260px_1fr] md:items-center"
            >
              <span className="text-sm text-white/25">{number}</span>

              <h3 className="text-sm font-semibold tracking-[.2em] transition group-hover:text-[#b89a62]">
                {title}
              </h3>

              <p className="max-w-2xl text-sm leading-7 text-white/40">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
