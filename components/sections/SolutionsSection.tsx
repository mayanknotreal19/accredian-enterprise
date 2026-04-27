// SolutionsSection: The "why us" problem–solution section.
// Improvement: structured as a two-column comparison (problem left / solution right)
// instead of a generic icon grid, making the value proposition clearer.

const SOLUTIONS = [
  {
    problem: "Generic online courses with low completion",
    solution: "Structured cohort programs with mentor check-ins every week",
    icon: "🎯",
  },
  {
    problem: "No alignment with your business goals",
    solution: "Custom learning paths mapped to your team's actual roles",
    icon: "📐",
  },
  {
    problem: "Zero visibility into learner progress",
    solution: "Live dashboards and cohort performance reports for L&D leads",
    icon: "📊",
  },
  {
    problem: "Certification that doesn't translate to skills",
    solution: "Capstone projects graded by industry practitioners",
    icon: "🏆",
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-white">
      <div className="section-container">
        {/* Section header */}
        <div className="max-w-2xl mb-16">
          <span className="label-overline">Why Accredian</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
            Learning programs that actually move the needle
          </h2>
          <p className="mt-4 text-lg text-neutral-500 leading-relaxed">
            Most corporate training fails because it's one-size-fits-all. Ours
            isn't. Here's what we do differently.
          </p>
        </div>

        {/* Problem/Solution grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SOLUTIONS.map((item) => (
            <div
              key={item.problem}
              className="group rounded-2xl border border-neutral-200 bg-neutral-50 p-6 hover:border-brand-blue/30 hover:bg-brand-blue-light/30 transition-all duration-300 hover:shadow-card"
            >
              <span className="text-2xl mb-4 block" role="img" aria-hidden>
                {item.icon}
              </span>

              {/* Problem (what we replace) */}
              <div className="flex items-start gap-3 mb-4">
                <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full border-2 border-red-300 bg-red-50 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                </span>
                <p className="text-sm text-neutral-500 line-through decoration-neutral-300">
                  {item.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="flex items-start gap-3">
                <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-brand-blue flex items-center justify-center">
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                    <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <p className="text-sm font-medium text-neutral-800">
                  {item.solution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
