// LogoStrip: Scrolling ticker of company names that have partnered with Accredian.
// Using text-based logos (word marks) to avoid image hosting dependencies.
// Improvement over reference: added fade edges for a cleaner loop visual.

const LOGOS = [
  "Infosys",
  "Cognizant",
  "Deloitte",
  "Amazon",
  "TCS",
  "Wipro",
  "Accenture",
  "Capgemini",
  "HCL Technologies",
  "Tech Mahindra",
  "IBM",
  "Oracle",
  "Flipkart",
  "Swiggy",
  "Zomato",
  "Razorpay",
  "HDFC Bank",
  "Bajaj Finserv",
];

export default function LogoStrip() {
  // Duplicate array for seamless infinite loop
  const logos = [...LOGOS, ...LOGOS];

  return (
    <section className="bg-white border-y border-neutral-100 py-10" aria-label="Trusted by leading companies">
      <div className="section-container mb-6">
        <p className="text-center text-label-lg font-semibold uppercase tracking-widest text-neutral-400">
          Trusted by teams at leading organisations
        </p>
      </div>

      {/* Fade edges */}
      <div className="relative overflow-hidden">
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, white, transparent)" }}
          aria-hidden
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, white, transparent)" }}
          aria-hidden
        />

        {/* Scrolling track */}
        <div className="flex animate-marquee whitespace-nowrap gap-0">
          {logos.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="inline-flex items-center px-8 py-2 shrink-0"
            >
              <span className="text-[0.9rem] font-semibold text-neutral-400 hover:text-neutral-700 transition-colors tracking-wide">
                {name}
              </span>
              <span className="ml-8 text-neutral-200 select-none">|</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
