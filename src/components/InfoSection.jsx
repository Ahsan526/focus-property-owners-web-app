import React from "react";

export default function InfoSection() {
  return (
    <section className="py-10 md:py-14 border-t border-slate-200 dark:border-slate-800">
      <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-start">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-focusNavy dark:text-white mb-3">
            What is Property Owners Insurance?
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-3">
            Property Owners Insurance protects landlords and investors against
            damage to buildings and loss connected with renting out property.
            It typically covers risks like fire, flood, storm damage, escape of
            water, subsidence, and can include cover for loss of rent and
            property owners&apos; liability.
          </p>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-4">
            Whether you own a single buy-to-let, a block of flats or a mixed-use
            building, having the right insurance in place helps ensure your
            rental income and investment are protected when the unexpected
            happens.
          </p>

          <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 text-xs flex gap-3 items-start">
            <div className="mt-0.5 h-6 w-6 rounded-full bg-focusAccent/10 text-focusAccent flex items-center justify-center text-sm">
              ℹ
            </div>
            <div>
              <p className="font-semibold text-focusNavy dark:text-white mb-0.5">
                Did you know?
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Many standard household policies won&apos;t cover rented
                properties correctly. Specialist property owners insurance is
                designed around landlords and investors.
              </p>
            </div>
          </div>
        </div>

        {/* “Graphic” card – uses simple layout + gradient */}
        <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-focusNavy to-slate-900 text-white shadow-md">
          <div className="p-4 h-full flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-focusAccent">
                Trusted by UK landlords
              </p>
              <p className="text-lg font-semibold mt-1">
                Protecting property investments since 2015.
              </p>
              <p className="text-xs text-slate-200 mt-2">
                Speak to a specialist advisor who understands lease terms,
                tenancy types and lender requirements.
              </p>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
              <div>
                <p className="text-2xl font-bold">10+</p>
                <p className="text-[11px] text-slate-200">Years experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold">4.9★</p>
                <p className="text-[11px] text-slate-200">Client feedback</p>
              </div>
              <div>
                <p className="text-2xl font-bold">UK</p>
                <p className="text-[11px] text-slate-200">Nationwide cover</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
