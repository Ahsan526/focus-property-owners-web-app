import React from "react";

const FEATURES = [
  {
    title: "Tailored Landlord Cover",
    desc: "Policies matched to your specific properties, tenants and risk profile.",
  },
  {
    title: "Independent Advice",
    desc: "We search our panel of insurers to find the right cover for you.",
  },
  {
    title: "Claims Support",
    desc: "Guidance through the claims process so you’re not left on your own.",
  },
  {
    title: "No-Obligation Quotes",
    desc: "Free, no-pressure quotations with clear explanations.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="py-8">
      <div className="grid gap-4 md:grid-cols-4">
        {FEATURES.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-4 shadow-sm flex flex-col gap-1"
          >
            <div className="h-9 w-9 rounded-full bg-focusAccent/10 text-focusAccent flex items-center justify-center text-lg">
              {/* simple icon circle */}
              <span>🏢</span>
            </div>
            <h3 className="text-sm font-semibold text-focusNavy dark:text-white">
              {item.title}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {item.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
