import Hero from "./components/Hero";
import FeatureStrip from "./components/FeatureStrip";
import InfoSection from "./components/InfoSection";
import LeadForm from "./components/LeadForm";
import WhyChoose from "./components/WhyChoose";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-focusBg dark:bg-slate-950 text-slate-900 dark:text-slate-100">

        {/* Header */}
        <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-full bg-focusNavy text-white font-bold flex items-center justify-center">
                F
              </div>
              <div>
                <p className="font-semibold text-focusNavy dark:text-white leading-tight">
                  Focus Insurance Services
                </p>
                <p className="text-xs text-slate-500">
                  Property Owners & Commercial Insurance Specialists
                </p>
              </div>
            </div>

            <button
              onClick={() => setDark((prev) => !prev)}
              className="border border-slate-300 dark:border-slate-600 px-3 py-1 rounded-full text-xs hover:bg-focusAccent/10"
            >
              {dark ? "Light Mode ☀" : "Dark Mode 🌙"}
            </button>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4">
          <Hero />
          <FeatureStrip />
          <InfoSection />

          {/* Quote Section */}
          <section className="py-10 md:py-16">
            <div className="grid md:grid-cols-2 gap-10">
              <div>
                <h2 className="text-3xl font-bold text-focusNavy dark:text-white mb-3">
                  Request Your Property Owners Insurance Quote
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm mb-4">
                  Share your property details, and a specialist broker will contact you with tailored cover options.
                </p>

                <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1 mb-4">
                  <li>• Cover for single properties or portfolios</li>
                  <li>• UK-based support and FCA regulated</li>
                  <li>• Fast turnaround time</li>
                </ul>

                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-xs">
                  <strong className="text-focusAccent">Important:</strong> Completing this form does not bind cover. A broker will confirm details before any policy is active.
                </div>
              </div>

              <LeadForm />
            </div>
          </section>

          <WhyChoose />
        </main>

        <Footer />
      </div>
    </div>
  );
}
