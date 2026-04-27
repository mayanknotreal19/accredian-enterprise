// OutcomesSection: Proof of impact — measurable results data.
// Design choice: large typographic numbers with descriptive context beats a plain stat grid.

const OUTCOMES = [
  {
    metric: "87%",
    description: "of learners report applying skills within 3 months of program completion",
    source: "Post-program survey, 2024",
  },
  {
    metric: "3.2×",
    description: "average increase in team productivity metrics reported by L&D managers",
    source: "Enterprise partner outcomes, H2 2024",
  },
  {
    metric: "92%",
    description: "cohort completion rate — industry average is below 30% for online courses",
    source: "Internal tracking, 2024",
  },
  {
    metric: "6 wks",
    description: "average time from sign-off to first cohort launch, including customisation",
    source: "Onboarding data, 2024",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Discovery call",
    body: "We learn about your team's size, roles, current skills gaps, and business objectives.",
  },
  {
    step: "02",
    title: "Custom program design",
    body: "Our curriculum team maps a learning path tailored to your context — no generic off-the-shelf modules.",
  },
  {
    step: "03",
    title: "Cohort kick-off",
    body: "Live orientation with your employees, your L&D team, and our program managers.",
  },
  {
    step: "04",
    title: "Ongoing mentorship",
    body: "Weekly live sessions, async Q&A, and 1:1 mentor access throughout the program.",
  },
  {
    step: "05",
    title: "Outcomes & reporting",
    body: "Completion dashboards, skill assessments, and a program impact report for leadership.",
  },
];

export default function OutcomesSection() {
  return (
    <section id="outcomes" className="py-24 bg-brand-navy text-white overflow-hidden relative">
      {/* Subtle decorative texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
        aria-hidden
      />

      <div className="section-container relative z-10">
        {/* Outcomes */}
        <div className="max-w-2xl mb-16">
          <span className="inline-flex items-center gap-2 text-label-lg font-semibold uppercase tracking-widest text-brand-teal">
            Measurable Impact
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            Numbers that matter to your leadership team
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden mb-24">
          {OUTCOMES.map((o) => (
            <div key={o.metric} className="bg-brand-navy-soft p-8 hover:bg-[#243656] transition-colors">
              <p className="stat-number text-4xl font-bold text-white mb-3 text-gradient">
                {o.metric}
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed mb-3">
                {o.description}
              </p>
              <p className="text-xs text-neutral-500 font-medium">{o.source}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="max-w-2xl mb-12">
          <span className="inline-flex items-center gap-2 text-label-lg font-semibold uppercase tracking-widest text-brand-teal">
            How it works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white tracking-tight leading-tight">
            From first call to trained team in 6 weeks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="relative">
              {/* Connector line */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div
                  className="hidden md:block absolute top-5 left-[calc(50%+20px)] right-0 h-px bg-white/10"
                  aria-hidden
                />
              )}
              <div className="flex flex-col items-start md:items-center text-left md:text-center">
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4 shrink-0">
                  <span className="text-xs font-bold text-brand-teal">{step.step}</span>
                </div>
                <h3 className="text-sm font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
