"use client";

import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  need: string;
  message: string;
};

type FormStatus = "idle" | "loading" | "success" | "error";

const TEAM_SIZES = [
  "1–10",
  "11–50",
  "51–200",
  "201–1000",
  "1000+",
];

const TRAINING_NEEDS = [
  "AI & Machine Learning",
  "Data Science & Analytics",
  "Product Management",
  "Leadership Development",
  "Cloud & DevOps",
  "Custom / Multiple",
];

const INITIAL: FormData = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  need: "",
  message: "",
};

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid work email";
    }
    if (!form.company.trim()) e.company = "Company name is required";
    if (!form.teamSize) e.teamSize = "Please select team size";
    if (!form.need) e.need = "Please select a training need";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("API error");
      setStatus("success");
      setForm(INITIAL);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-neutral-100">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: pitch */}
          <div>
            <span className="label-overline">Get Started</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
              Let's design a program for your team
            </h2>
            <p className="mt-5 text-lg text-neutral-500 leading-relaxed">
              Fill in the form and our enterprise team will reach out within
              one business day with a custom proposal.
            </p>

            <ul className="mt-10 space-y-5">
              {[
                { icon: "📞", title: "Free 45-minute consultation", body: "No obligation, no sales pressure — just a candid conversation about your needs." },
                { icon: "📋", title: "Custom program proposal", body: "We'll send you a tailored curriculum, timeline, and pricing within 3 business days." },
                { icon: "🚀", title: "Fast onboarding", body: "First cohort can kick off within 6 weeks of agreement." },
              ].map((item) => (
                <li key={item.title} className="flex items-start gap-4">
                  <span className="text-2xl mt-0.5" role="img" aria-hidden>{item.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-neutral-900">{item.title}</p>
                    <p className="text-sm text-neutral-500 mt-0.5 leading-relaxed">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-7 sm:p-10">
            {status === "success" ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-green-600" aria-hidden>
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">We'll be in touch!</h3>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                  Thanks for reaching out. Our enterprise team will contact you within one business day.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-sm font-medium text-brand-blue hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Enterprise enquiry form">
                <h3 className="text-lg font-bold text-neutral-900 mb-1">Request a consultation</h3>

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Full name" error={errors.name}>
                    <input
                      type="text"
                      name="name"
                      id="name"
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Priya Sharma"
                      className={inputClass(!!errors.name)}
                    />
                  </Field>
                  <Field label="Work email" error={errors.email}>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="priya@company.com"
                      className={inputClass(!!errors.email)}
                    />
                  </Field>
                </div>

                {/* Company */}
                <Field label="Company name" error={errors.company}>
                  <input
                    type="text"
                    name="company"
                    id="company"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                    className={inputClass(!!errors.company)}
                  />
                </Field>

                {/* Team size + Training need */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Team size" error={errors.teamSize}>
                    <select
                      name="teamSize"
                      id="teamSize"
                      value={form.teamSize}
                      onChange={handleChange}
                      className={inputClass(!!errors.teamSize)}
                    >
                      <option value="">Select size</option>
                      {TEAM_SIZES.map((s) => <option key={s} value={s}>{s} employees</option>)}
                    </select>
                  </Field>
                  <Field label="Training need" error={errors.need}>
                    <select
                      name="need"
                      id="need"
                      value={form.need}
                      onChange={handleChange}
                      className={inputClass(!!errors.need)}
                    >
                      <option value="">Select area</option>
                      {TRAINING_NEEDS.map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </Field>
                </div>

                {/* Message */}
                <Field label="Anything else? (optional)">
                  <textarea
                    name="message"
                    id="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your goals, timeline, or specific requirements..."
                    rows={3}
                    className={inputClass(false) + " resize-none"}
                  />
                </Field>

                {status === "error" && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                    Something went wrong. Please try again or email us at enterprise@accredian.com
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-3.5 text-sm font-semibold text-white bg-brand-blue rounded-xl hover:bg-brand-blue-dark transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                >
                  {status === "loading" ? "Sending…" : "Request a free consultation →"}
                </button>

                <p className="text-xs text-neutral-400 text-center leading-relaxed">
                  By submitting, you agree to be contacted by our enterprise team.
                  We don't spam — ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Small helpers ---- */

function inputClass(hasError: boolean) {
  return [
    "w-full px-3.5 py-2.5 text-sm text-neutral-900 bg-white border rounded-lg transition-colors",
    "placeholder:text-neutral-400",
    "focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue",
    hasError
      ? "border-red-400 bg-red-50"
      : "border-neutral-200 hover:border-neutral-300",
  ].join(" ");
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-neutral-700 uppercase tracking-wide">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
