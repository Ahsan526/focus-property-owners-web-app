import React from "react";

export default function Hero() {
  return (
    <section className="pt-8 md:pt-12">
      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {/* Text side */}
        <div className="flex flex-col justify-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-medium text-focusAccent bg-focusAccent/5 border border-focusAccent/40 rounded-full px-3 py-1 w-fit mb-3">
            Property Owners Insurance · UK Landlords
          </span>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-focusNavy dark:text-white leading-tight mb-3">
            Comprehensive cover for{" "}
            <span className="text-focusAccent">your rental properties</span>.
          </h1>

          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-4">
            Protect your residential and mixed-use properties against fire,
            flood, storm damage, loss of rent, liability claims and more. Our
            specialist brokers help landlords and investors secure the right
            protection at the right price.
          </p>

          <div className="flex flex-wrap gap-3 mb-5">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="h-6 w-6 rounded-full bg-focusAccent/10 flex items-center justify-center text-focusAccent text-sm">
                ✓
              </span>
              FCA regulated broker
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="h-6 w-6 rounded-full bg-focusAccent/10 flex items-center justify-center text-focusAccent text-sm">
                ✓
              </span>
              10+ years property cover experience
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="h-6 w-6 rounded-full bg-focusAccent/10 flex items-center justify-center text-focusAccent text-sm">
                ✓
              </span>
              UK-based claims support
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#quote"
              className="inline-flex items-center justify-center rounded-full bg-focusAccent text-white text-sm font-semibold px-5 py-2.5 shadow-sm hover:bg-focusAccent/90 transition"
            >
              Request your quote
            </a>
            <a
              href="tel:01733263311"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 text-sm font-semibold px-4 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Call 01733 263311
            </a>
          </div>
        </div>

        {/* Image side */}
        <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-200 dark:border-slate-800">
          <div
            className="h-full min-h-[260px] w-full bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(0,29,61,0.75), rgba(0,29,61,0.1)), url('/images/property-hero.jpg')",
            }}
          />
          <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-slate-900/95 rounded-xl px-4 py-3 text-xs shadow">
            <p className="font-semibold text-focusNavy dark:text-white">
              Property Owners Insurance
            </p>
            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              Cover for single lets, HMOs, blocks of flats and buy-to-let
              portfolios across the UK.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
