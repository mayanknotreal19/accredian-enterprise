"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    quote:
      "We rolled out the AI & Data Science program to 120 analysts across three geographies. The cohort model and weekly live sessions made all the difference — our completion rate was 91%, which we couldn't get close to with self-paced platforms.",
    name: "Priya Krishnamurthy",
    role: "Head of L&D",
    company: "Infosys BPO",
    initials: "PK",
    color: "bg-brand-blue",
  },
  {
    quote:
      "What impressed us was how quickly the curriculum team understood our product context. Within two weeks they had a custom product management track that mapped exactly to how our PMs work. The senior folks loved it.",
    name: "Rahul Gupta",
    role: "VP People & Culture",
    company: "Razorpay",
    initials: "RG",
    color: "bg-brand-teal",
  },
  {
    quote:
      "The reporting dashboards gave our CHRO real-time visibility during the program. We presented cohort outcomes to leadership before the program even ended. That level of transparency is rare.",
    name: "Meena Sethi",
    role: "Chief People Officer",
    company: "Bajaj Finserv",
    initials: "MS",
    color: "bg-neutral-700",
  },
  {
    quote:
      "We tried two other platforms before Accredian. Neither got past 40% completion. With Accredian, the mentor accountability and live check-ins made our team actually show up and finish. The capstone projects were particularly valuable.",
    name: "Arjun Nair",
    role: "Director, Engineering Excellence",
    company: "Tech Mahindra",
    initials: "AN",
    color: "bg-brand-blue-dark",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const t = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="py-24 bg-white border-t border-neutral-100">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="label-overline">Testimonials</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
            Heard from L&D leaders like you
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
          {/* Large quote */}
          <div className="lg:col-span-3 bg-neutral-50 rounded-2xl p-8 sm:p-10 border border-neutral-200">
            {/* Quote mark */}
            <svg
              className="text-brand-blue/20 mb-5"
              width="48"
              height="36"
              viewBox="0 0 48 36"
              fill="currentColor"
              aria-hidden
            >
              <path d="M0 36V22.182C0 9.697 7.636 2.424 22.909 0L24.727 3.636C18.182 5.09 13.94 7.727 11.999 11.545c-1.212 2.424-1.696 4.97-1.454 7.637H16v17.181H0zm24 0V22.182C24 9.697 31.636 2.424 46.909 0L48.727 3.636C42.182 5.09 37.94 7.727 36 11.545c-1.212 2.424-1.697 4.97-1.455 7.637H40v17.181H24z" />
            </svg>
            <blockquote className="text-lg sm:text-xl text-neutral-700 leading-relaxed mb-8 font-medium">
              {t.quote}
            </blockquote>
            <div className="flex items-center gap-4">
              <div className={`w-11 h-11 rounded-full ${t.color} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                {t.initials}
              </div>
              <div>
                <p className="font-semibold text-neutral-900 text-sm">{t.name}</p>
                <p className="text-sm text-neutral-500">
                  {t.role} · {t.company}
                </p>
              </div>
            </div>
          </div>

          {/* Selector list */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.name}
                onClick={() => setActive(i)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                  active === i
                    ? "border-brand-blue bg-brand-blue-light shadow-sm"
                    : "border-neutral-200 bg-white hover:border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                    {item.initials}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${active === i ? "text-brand-blue" : "text-neutral-800"}`}>
                      {item.name}
                    </p>
                    <p className="text-xs text-neutral-500">{item.company}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
