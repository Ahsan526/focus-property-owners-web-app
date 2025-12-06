import React from "react";

const POINTS = [
  {
    label: "FCA Regulated",
    text: "Authorised and regulated by the Financial Conduct Authority for your peace of mind.",
    icon: "🛡️",
  },
  {
    label: "Independent Broker",
    text: "We’re not tied to any single insurer, so we can search the market on your behalf.",
    icon: "🔍",
  },
  {
    label: "Specialist Property Insurers",
    text: "Access to insurers who understand landlord risks and complex portfolios.",
    icon: "🏘️",
  },
  {
    label: "Dedicated Support",
    text: "From quote to claim, you’ll deal with a friendly UK-based team.",
    icon: "🤝",
  },
  {
    label: "Clear Explanations",
    text: "We explain terms and exclusions in plain English, not jargon.",
    icon: "📄",
  },
  {
    label: "Regular Reviews",
    text: "We can review your cover to keep it aligned with your portfolio.",
    icon: "📈",
  },
];

export default function WhyChoose() {
  return (
    <section className="py-12 md:py-16 border-t border-slate-200 dark:border-slate-800">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-focusNavy dark:text-white">
          Why Property Owners Choose Focus Insurance
        </h2>
        <p className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
          We combine specialist market access with personal service to help you
          protect what matters most: your property investments and rental income.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {POINTS.map((item) => (
          <article
            key={item.label}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-5 shadow-sm flex flex-col gap-2"
          >
            <div className="h-9 w-9 rounded-full bg-focusAccent/10 text-focusAccent flex items-center justify-center text-lg">
              <span>{item.icon}</span>
            </div>
            <h3 className="text-sm font-semibold text-focusNavy dark:text-white">
              {item.label}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {item.text}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
