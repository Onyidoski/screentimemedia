"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CATEGORIES, EMAIL } from "@/lib/data";
import { EASE } from "@/lib/motion";

const BUDGETS = ["< $1K", "$1K - $5K", "$5K - $15K", "$15K+"];

const inputClass =
  "w-full border-b border-line bg-transparent py-4 text-lg text-bone placeholder:text-fog/60 focus:border-signal focus:outline-none transition-colors";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [budget, setBudget] = useState<string | null>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="border border-line bg-coal p-10 md:p-14"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-signal">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-ink">
            <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
          </svg>
        </span>
        <h2 className="expanded mt-8 font-display text-3xl font-black uppercase tracking-tight md:text-4xl">
          Brief received.
        </h2>
        <p className="mt-4 max-w-md leading-relaxed text-fog">
          We read every brief personally and reply within 48 hours. If it’s
          urgent, write to us directly at{" "}
          <a href={`mailto:${EMAIL}`} className="text-bone underline decoration-signal underline-offset-4">
            {EMAIL}
          </a>
          .
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-10">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-fog">Your name</label>
          <input id="name" name="name" required placeholder="Ada Lovelace" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="label text-fog">Email</label>
          <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="label text-fog">What do you need?</label>
        <select id="service" name="service" required defaultValue="" className={`${inputClass} appearance-none`}>
          <option value="" disabled className="bg-ink">Select a service</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c} className="bg-ink">{c}</option>
          ))}
          <option value="Multiple" className="bg-ink">Multiple / Not sure yet</option>
        </select>
      </div>

      <fieldset>
        <legend className="label text-fog">Budget range</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {BUDGETS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBudget(b)}
              className={`label rounded-full border px-4 py-2 transition-colors duration-300 ${
                budget === b
                  ? "border-signal bg-signal text-ink"
                  : "border-line text-fog hover:border-fog hover:text-bone"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="label text-fog">About the project</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Goals, timeline, references, anything that helps us understand the assignment."
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="label self-start rounded-full border border-bone px-10 py-5 text-bone transition-colors duration-300 hover:border-signal hover:bg-signal hover:text-ink"
      >
        Send the brief ↗
      </button>
    </form>
  );
}
