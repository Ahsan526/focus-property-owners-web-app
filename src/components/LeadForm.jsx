import React, { useState } from "react";
import { supabase } from "../lib/supabaseClient";

const PRODUCTS = [
  "Single Residential Property",
  "Block of Flats",
  "HMO Property",
  "Mixed-Use / Commercial & Residential",
  "Property Portfolio",
  "Other",
];

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    product: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccess(false);

    if (!form.name || !form.email || !form.product) {
      setErrorMsg("Please fill in your name, email and property type.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from("leads").insert([
        {
          name: form.name,
          email: form.email,
          product: form.product,
          message: form.message,
        },
      ]);

      if (error) {
        console.error(error);
        setErrorMsg("Something went wrong. Please try again.");
      } else {
        setSuccess(true);
        setForm({ name: "", email: "", product: "", message: "" });
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-md border border-slate-200 dark:border-slate-800 p-5 md:p-6">
      <h3 className="text-lg font-semibold text-focusNavy dark:text-white mb-1">
        Get your quote
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Complete the form below and one of our advisors will be in touch to
        discuss your options.
      </p>

      {success && (
        <div className="mb-3 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-800 px-3 py-2 text-xs">
          Thank you — your enquiry has been received. We&apos;ll contact you
          shortly.
        </div>
      )}

      {errorMsg && (
        <div className="mb-3 rounded-lg border border-red-300 bg-red-50 text-red-700 px-3 py-2 text-xs">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Name *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-focusAccent"
            placeholder="Your full name"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-focusAccent"
            placeholder="you@example.com"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Property type / product *
          </label>
          <select
            name="product"
            value={form.product}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-focusAccent"
          >
            <option value="">Select an option</option>
            {PRODUCTS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-200">
            Additional details (optional)
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-focusAccent resize-none"
            placeholder="Number of properties, location, current insurer, renewal date..."
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-focusNavy text-white text-sm font-semibold py-2.5 px-4 hover:bg-focusAccent transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : "Submit enquiry"}
        </button>

        <p className="text-[10px] text-slate-500 mt-1">
          By submitting this form you agree that we may contact you about your
          enquiry. Your details will be handled in line with our privacy policy.
        </p>
      </form>
    </div>
  );
}
