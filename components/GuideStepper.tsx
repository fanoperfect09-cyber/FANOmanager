"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

type Step = { title: string; text: string; tips: string[] };

type Props = {
  lang: string;
  steps: Step[];
  labels: { stepLabel: string; next: string; prev: string; finish: string; startAccount: string };
};

export default function GuideStepper({ lang, steps, labels }: Props) {
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const isLast = index === steps.length - 1;
  const progress = ((index + 1) / steps.length) * 100;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <p className="text-sm font-semibold text-teal-700">
        {labels.stepLabel.replace("{n}", String(index + 1)).replace("{total}", String(steps.length))}
      </p>

      {/* Barre de progression */}
      <div
        className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={index + 1}
      >
        <div className="h-full rounded-full bg-teal-600 transition-all" style={{ width: `${progress}%` }} />
      </div>

      {/* Points de navigation */}
      <ol className="mt-4 flex flex-wrap gap-2" aria-label="Étapes">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${i + 1}. ${s.title}`}
              aria-current={i === index ? "step" : undefined}
              className={`h-9 w-9 rounded-full text-sm font-bold ${
                i === index
                  ? "bg-teal-700 text-white"
                  : i < index
                    ? "bg-teal-100 text-teal-800"
                    : "bg-slate-100 text-slate-600"
              }`}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <h2 className="mt-6 text-2xl font-bold text-slate-900">{step.title}</h2>
      <p className="mt-3 text-base leading-relaxed text-slate-700">{step.text}</p>

      <ul className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4">
        {step.tips.map((tip) => (
          <li key={tip} className="flex gap-2 text-sm text-slate-700">
            <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
          className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {labels.prev}
        </button>
        {isLast ? (
          <Link
            href={`/${lang}/signup`}
            className="rounded-xl bg-teal-700 px-5 py-3 text-center font-bold text-white hover:bg-teal-800"
          >
            {labels.startAccount}
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
            className="rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800"
          >
            {labels.next}
          </button>
        )}
      </div>
    </div>
  );
}
