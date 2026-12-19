"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { currencies, formatPrice, plans, type Currency, type Plan } from "@/lib/plans";

type Dict = {
  currencyLabel: string;
  perMonth: string;
  popular: string;
  choose: string;
  plans: Record<string, { name: string; tagline: string }>;
  lines: Record<string, string>;
};

function fill(template: string, n: number | string) {
  return template.replace("{n}", String(n));
}

function featureLines(plan: Plan, lines: Dict["lines"]): string[] {
  const out = [
    fill(lines.credits, plan.credits),
    fill(lines.shops, plan.shops),
    plan.products === null ? lines.productsUnlimited : fill(lines.products, plan.products),
    fill(lines.storage, plan.storageGb),
    fill(lines.orders, plan.orders),
    fill(lines.commission, plan.commission),
  ];
  if (plan.reports === "weekly") out.push(lines.reportsWeekly);
  if (plan.reports === "daily") out.push(lines.reportsDaily);
  if (plan.reports === "hourly") {
    out.push(lines.reportsHourly);
    out.push(lines.whatsappDailyAlerts);
  }
  return out;
}

export default function PricingTable({
  lang,
  defaultCurrency,
  dict,
}: {
  lang: string;
  defaultCurrency: Currency;
  dict: Dict;
}) {
  const [currency, setCurrency] = useState<Currency>(defaultCurrency);

  return (
    <div>
      {/* Choix de la devise */}
      <div role="group" aria-label={dict.currencyLabel} className="inline-flex rounded-xl border border-slate-300 bg-white p-1">
        {currencies.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCurrency(c)}
            aria-pressed={currency === c}
            className={`rounded-lg px-4 py-2 text-sm font-bold ${
              currency === c ? "bg-teal-700 text-white" : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            {c === "XOF" ? "FCFA" : c}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => {
          const meta = dict.plans[plan.id];
          return (
            <article
              key={plan.id}
              className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                plan.popular ? "border-teal-600 ring-2 ring-teal-600" : "border-slate-200"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-6 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">
                  {dict.popular}
                </span>
              )}
              <h3 className="text-xl font-bold text-slate-900">{meta.name}</h3>
              <p className="text-sm text-slate-600">{meta.tagline}</p>
              <p className="mt-4">
                <span className="text-3xl font-extrabold text-slate-900">
                  {formatPrice(plan.price[currency], currency, lang)}
                </span>{" "}
                <span className="text-sm text-slate-600">{dict.perMonth}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5">
                {featureLines(plan, dict.lines).map((line) => (
                  <li key={line} className="flex gap-2 text-sm text-slate-700">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/${lang}/signup?plan=${plan.id}`}
                className={`mt-6 rounded-xl px-5 py-3 text-center font-bold ${
                  plan.popular
                    ? "bg-teal-700 text-white hover:bg-teal-800"
                    : "border-2 border-teal-700 text-teal-700 hover:bg-teal-50"
                }`}
              >
                {dict.choose}
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}
