"use client";

const HERO_STATS = [
  { value: "200+", label: "Enterprise clients" },
  { value: "50k+", label: "Employees trained" },
  { value: "95%", label: "Program completion" },
  { value: "4.8★", label: "Learner satisfaction" },
];

export default function HeroSection() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-neutral-50"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />

      {/* Decorative top-right blob — restrained, not gaudy */}
      <div
        className="absolute -top-20 right-0 w-[520px] h-[520px] rounded-full opacity-[0.07] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 70% 30%, #0052CC, #00A3BF)",
          filter: "blur(80px)",
        }}
        aria-hidden
      />

      <div className="section-container relative z-10 py-20 lg:py-28">
        <div className="max-w-3xl">
          {/* Overline badge */}
          <div className="fade-up-1 inline-flex items-center gap-2 px-3 py-1.5 bg-brand-blue-light rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
            <span className="text-label-lg font-semibold text-brand-blue uppercase tracking-widest">
              Enterprise Learning Partner
            </span>
          </div>

          {/* Main headline */}
          <h1 className="fade-up-2 text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-[1.1] tracking-tight mb-6">
            Upskill your workforce.{" "}
            <span className="text-gradient">At scale.</span>
          </h1>

          {/* Sub-headline */}
          <p className="fade-up-3 text-lg sm:text-xl text-neutral-500 leading-relaxed max-w-2xl mb-10">
            Accredian partners with forward-thinking organisations to deliver
            mentor-led, outcome-driven learning programs in AI, data science,
            product management, and leadership — built for measurable business
            impact.
          </p>

          {/* CTAs */}
          <div className="fade-up-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <button
              onClick={scrollToContact}
              className="group px-7 py-3.5 text-base font-semibold text-white bg-brand-blue rounded-xl hover:bg-brand-blue-dark transition-all duration-200 shadow-md hover:shadow-lg hover:-translate-y-px"
            >
              Get a free consultation
              <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() => {
                const el = document.querySelector("#programs");
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 72;
                  window.scrollTo({ top, behavior: "smooth" });
                }
              }}
              className="px-7 py-3.5 text-base font-semibold text-neutral-700 bg-white border border-neutral-200 rounded-xl hover:border-neutral-300 hover:bg-neutral-50 transition-all duration-200"
            >
              Explore programs
            </button>
          </div>

          {/* Social proof snippet */}
          <p className="fade-up-4 mt-6 text-sm text-neutral-400">
            Trusted by teams at{" "}
            <span className="font-medium text-neutral-600">Infosys, Cognizant, Deloitte, Amazon</span>{" "}
            and 200+ more.
          </p>
        </div>

        {/* Stats row */}
        <div className="mt-16 pt-10 border-t border-neutral-200 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 sm:divide-x sm:divide-neutral-200">
          {HERO_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`${i === 0 ? "" : "sm:pl-8"} fade-up-${i + 1}`}
            >
              <p className="stat-number text-3xl font-bold text-neutral-900 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
