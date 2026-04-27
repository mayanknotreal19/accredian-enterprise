"use client";

import { useState } from "react";

// ProgramsSection: Tabbed program catalog with program details
// Improvement: Added category tabs instead of scrolling a flat list — makes navigation faster for HR/L&D buyers

const CATEGORIES = ["All", "AI & Data", "Product", "Leadership", "Cloud & Tech"];

const PROGRAMS = [
  {
    category: "AI & Data",
    title: "AI & Machine Learning for Business Teams",
    duration: "12 weeks",
    mode: "Live + Async",
    participants: "Up to 50",
    level: "Beginner–Intermediate",
    outcomes: ["Build & evaluate ML models", "Automate business processes", "Data-driven decision making"],
    tag: "Most popular",
  },
  {
    category: "AI & Data",
    title: "Data Science & Analytics",
    duration: "16 weeks",
    mode: "Live cohort",
    participants: "Up to 40",
    level: "Intermediate",
    outcomes: ["SQL, Python, visualization", "Statistical analysis", "Dashboard building"],
    tag: "",
  },
  {
    category: "AI & Data",
    title: "Generative AI for Enterprise",
    duration: "8 weeks",
    mode: "Hybrid",
    participants: "Up to 100",
    level: "All levels",
    outcomes: ["LLMs and prompt engineering", "AI tool integration", "Use-case identification"],
    tag: "New",
  },
  {
    category: "Product",
    title: "Product Management Certification",
    duration: "20 weeks",
    mode: "Live cohort",
    participants: "Up to 30",
    level: "Intermediate",
    outcomes: ["Roadmapping & prioritisation", "User research methods", "Product metrics & OKRs"],
    tag: "",
  },
  {
    category: "Product",
    title: "Product Strategy & Leadership",
    duration: "12 weeks",
    mode: "Live + Async",
    participants: "Up to 25",
    level: "Advanced",
    outcomes: ["Strategic product thinking", "Stakeholder alignment", "Go-to-market planning"],
    tag: "",
  },
  {
    category: "Leadership",
    title: "Senior Leadership & Executive Program",
    duration: "10 weeks",
    mode: "Blended",
    participants: "Up to 20",
    level: "Advanced",
    outcomes: ["Strategic decision making", "Team performance", "Change management"],
    tag: "Executive",
  },
  {
    category: "Leadership",
    title: "First-Time Manager Program",
    duration: "8 weeks",
    mode: "Live cohort",
    participants: "Up to 40",
    level: "Beginner",
    outcomes: ["Giving effective feedback", "Goal setting frameworks", "Conflict resolution"],
    tag: "",
  },
  {
    category: "Cloud & Tech",
    title: "Cloud Computing & DevOps",
    duration: "14 weeks",
    mode: "Live + Async",
    participants: "Up to 35",
    level: "Intermediate",
    outcomes: ["AWS / GCP fundamentals", "CI/CD pipelines", "Infrastructure as code"],
    tag: "",
  },
];

const TAG_COLORS: Record<string, string> = {
  "Most popular": "bg-brand-blue text-white",
  "New": "bg-brand-teal text-white",
  "Executive": "bg-neutral-900 text-white",
};

export default function ProgramsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = PROGRAMS.filter(
    (p) => activeTab === "All" || p.category === activeTab
  );

  return (
    <section id="programs" className="py-24 bg-neutral-50 border-t border-neutral-100">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <span className="label-overline">Program Catalog</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
            Programs built for your team's context
          </h2>
          <p className="mt-4 text-lg text-neutral-500 leading-relaxed">
            Every program is delivered by industry practitioners and customised
            to your organisation's domain, stack, and learning objectives.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Program categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeTab === cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 text-sm font-medium rounded-full border transition-all duration-150 ${
                activeTab === cat
                  ? "bg-brand-blue text-white border-brand-blue shadow-sm"
                  : "bg-white text-neutral-600 border-neutral-200 hover:border-neutral-300 hover:text-neutral-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Program cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((prog) => (
            <div
              key={prog.title}
              className="bg-white rounded-2xl border border-neutral-200 p-6 flex flex-col hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-250"
            >
              {/* Tag */}
              {prog.tag && (
                <span className={`self-start text-[0.65rem] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3 ${TAG_COLORS[prog.tag] ?? "bg-neutral-100 text-neutral-600"}`}>
                  {prog.tag}
                </span>
              )}

              <h3 className="text-base font-semibold text-neutral-900 mb-3 leading-snug">
                {prog.title}
              </h3>

              {/* Meta */}
              <div className="flex flex-wrap gap-2 mb-4">
                {[prog.duration, prog.mode, prog.level].map((m) => (
                  <span key={m} className="text-xs text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-full">
                    {m}
                  </span>
                ))}
              </div>

              {/* Outcomes */}
              <ul className="space-y-2 mb-5 flex-1">
                {prog.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-sm text-neutral-600">
                    <svg className="mt-0.5 shrink-0 text-brand-blue" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                      <path d="M2.5 7L6 10.5L11.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {o}
                  </li>
                ))}
              </ul>

              <button
                className="mt-auto w-full py-2.5 text-sm font-semibold text-brand-blue border border-brand-blue/30 rounded-xl hover:bg-brand-blue hover:text-white transition-all duration-200"
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 72;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
              >
                Request details →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
