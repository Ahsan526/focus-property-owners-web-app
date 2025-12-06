import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10 bg-focusNavy text-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6 text-xs">
        <div>
          <p className="font-semibold mb-1">Focus Insurance Services</p>
          <p className="text-[11px] text-slate-200">
            Independent insurance brokers serving UK landlords and businesses.
            We provide tailored insurance solutions with access to specialist
            markets and competitive rates.
          </p>
        </div>

        <div>
          <p className="font-semibold mb-1">Contact</p>
          <p>Phone: 01733 263311</p>
          <p>Email: info@focusinsurance.co.uk</p>
          <p className="mt-1">
            Office: 29 Ivatt Way, Peterborough, PE3 7PH, United Kingdom
          </p>
        </div>

        <div>
          <p className="font-semibold mb-1">Regulation</p>
          <p className="text-[11px] text-slate-200">
            Focus Insurance Services Ltd is authorised and regulated by the
            Financial Conduct Authority (FCA). Client money is held in
            segregated trust accounts in accordance with FCA rules.
          </p>
        </div>
      </div>

      <div className="border-t border-slate-700/60 text-[10px] text-slate-300 px-4 py-3 text-center">
        © {new Date().getFullYear()} Focus Insurance Services. All rights
        reserved.
      </div>
    </footer>
  );
}
