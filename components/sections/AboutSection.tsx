// AboutSection: Credibility and differentiators for enterprise buyers.
// This addresses the "who are you?" question that procurement teams ask.

const DIFFERENTIATORS = [
  {
    title: "IIT-affiliated curriculum",
    body: "Programs co-designed with faculty from IIT Guwahati and leading industry practitioners.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <path d="M11 2L14.09 8.26L21 9.27L16 14.14L17.18 21.02L11 17.77L4.82 21.02L6 14.14L1 9.27L7.91 8.26L11 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Live mentor-led delivery",
    body: "Every cohort has a dedicated program manager and industry mentor. No recorded-lecture-only programs.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Verifiable certification",
    body: "Digital certificates with unique credential IDs — verifiable by your HR teams and on LinkedIn.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Dedicated enterprise support",
    body: "A named account manager, not a generic support queue. You get a human who knows your context.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Multi-geography delivery",
    body: "Cohorts across India, APAC, Middle East, and Europe — with timezone-aware scheduling.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Flexible billing",
    body: "Per-seat, cohort, or annual subscription models — structured for enterprise procurement cycles.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" className="text-brand-blue" aria-hidden>
        <rect x="2" y="5" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2 10h20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-neutral-50 border-t border-neutral-100">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: copy */}
          <div>
            <span className="label-overline">About Accredian</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
              Built for enterprise. Loved by learners.
            </h2>
            <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
              Accredian is an outcomes-focused learning platform founded in 2020.
              We started with individual learners and quickly found our purpose
              partnering with enterprises to build learning programs that
              actually produce skilled employees — not just certificates.
            </p>
            <p className="mt-4 text-lg text-neutral-500 leading-relaxed">
              Today we work with 200+ organisations, from nimble Series-B
              startups to Fortune 500 conglomerates, across India and Southeast
              Asia.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-6 py-8 border-y border-neutral-200">
              {[
                { n: "2020", l: "Founded" },
                { n: "200+", l: "Enterprise clients" },
                { n: "50k+", l: "Employees trained" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="stat-number text-2xl font-bold text-neutral-900">{s.n}</p>
                  <p className="text-sm text-neutral-500 mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: differentiators grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DIFFERENTIATORS.map((d) => (
              <div
                key={d.title}
                className="group bg-white rounded-xl border border-neutral-200 p-5 hover:shadow-card hover:border-brand-blue/30 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-lg bg-brand-blue-light flex items-center justify-center mb-3 group-hover:bg-brand-blue/10 transition-colors">
                  {d.icon}
                </div>
                <h3 className="text-sm font-semibold text-neutral-900 mb-1.5">{d.title}</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
