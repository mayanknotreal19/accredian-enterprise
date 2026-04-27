"use client";
// Footer: Clean enterprise footer with nav links, contact info, and legal.
// Improvement: Single-column mobile layout with clear information hierarchy.

const FOOTER_LINKS = {
  Programs: [
    "AI & Machine Learning",
    "Data Science",
    "Product Management",
    "Leadership Development",
    "Cloud & DevOps",
    "Generative AI",
  ],
  Company: [
    "About Accredian",
    "Blog",
    "Careers",
    "Press",
    "Partner with us",
  ],
  Support: [
    "Enterprise FAQ",
    "Program brochures",
    "Learner login",
    "Contact support",
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white border-t border-white/10" role="contentinfo">
      {/* CTA banner */}
      <div className="border-b border-white/10">
        <div className="section-container py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xl font-bold text-white mb-1">
              Ready to upskill your team?
            </p>
            <p className="text-neutral-400 text-sm">
              Talk to our enterprise team and get a custom proposal in 3 business days.
            </p>
          </div>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.querySelector("#contact");
              if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - 72;
                window.scrollTo({ top, behavior: "smooth" });
              }
            }}
            className="shrink-0 px-6 py-3 text-sm font-semibold text-brand-navy bg-white rounded-xl hover:bg-neutral-100 transition-colors shadow-sm"
          >
            Get started →
          </a>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="section-container py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center justify-center w-8 h-8 bg-brand-blue rounded-lg">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d="M3 14L9 4l6 10H3z" fill="white" />
                </svg>
              </span>
              <span className="text-base font-bold text-white tracking-tight">
                Accredian
                <span className="ml-1 text-[0.6rem] font-semibold uppercase tracking-widest text-brand-teal align-middle">
                  Enterprise
                </span>
              </span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Outcome-driven learning programs for enterprise teams — built for
              scale, delivered with precision.
            </p>
            <div className="mt-6 space-y-2 text-sm text-neutral-400">
              <p>
                <span className="text-neutral-500 font-medium">Email: </span>
                <a href="mailto:enterprise@accredian.com" className="hover:text-white transition-colors">
                  enterprise@accredian.com
                </a>
              </p>
              <p>
                <span className="text-neutral-500 font-medium">Phone: </span>
                <a href="tel:+918000000000" className="hover:text-white transition-colors">
                  +91 80000 00000
                </a>
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-[0.7rem] font-bold uppercase tracking-widest text-neutral-500 mb-4">
                {heading}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-neutral-400 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Legal row */}
      <div className="border-t border-white/10">
        <div className="section-container py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {year} Accredian. All rights reserved.</p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="hover:text-neutral-300 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
