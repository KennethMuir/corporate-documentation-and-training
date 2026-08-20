"use client";

import { ArrowUpRight } from "lucide-react";

const courses = [
  {
    category: "MANAGEMENT",
    title: "Corporate Report Writing",
    description: "Create concise, professional reports that communicate decisions, findings and recommendations.",
  },
  {
    category: "OPERATIONS",
    title: "SOP Development",
    description: "Learn how to design practical standard operating procedures that teams can actually use.",
  },
  {
    category: "GOVERNANCE",
    title: "Policy & Procedure Documentation",
    description: "Build coherent policy frameworks and supporting procedures for organizational governance.",
  },
  {
    category: "RECORDS",
    title: "Document Control",
    description: "Establish reliable systems for document versions, approvals, distribution and retention.",
  },
];

export default function Training() {
  return (
    <section id="training" className="bg-[#faf9f6] py-28 md:py-36">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <div className="gold-line" />
              <span className="text-xs uppercase tracking-[.25em] text-black/45">
                Documentation Academy
              </span>
            </div>

            <h2 className="display text-5xl leading-tight md:text-7xl">
              Learn to document
              <br />
              <span className="text-black/30">like an institution.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-black/50">
              Practical training for professionals who understand that good
              documentation is not administration � it is institutional
              infrastructure.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#b89a62]"
            >
              View Training Catalogue
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div>
            {courses.map((course, index) => (
              <article
                key={course.title}
                className="group border-t border-black/10 py-8"
              >
                <div className="grid gap-5 md:grid-cols-[90px_1fr_auto] md:items-center">
                  <span className="text-xs text-black/25">
                    0{index + 1}
                  </span>

                  <div>
                    <span className="text-[10px] font-semibold tracking-[.2em] text-[#b89a62]">
                      {course.category}
                    </span>

                    <h3 className="mt-2 text-xl font-medium">
                      {course.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-black/45">
                      {course.description}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition group-hover:border-[#b89a62] group-hover:bg-[#b89a62] group-hover:text-white">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </article>
            ))}

            <div className="border-t border-black/10 pt-8 text-xs uppercase tracking-[.2em] text-black/35">
              Custom corporate training available
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
