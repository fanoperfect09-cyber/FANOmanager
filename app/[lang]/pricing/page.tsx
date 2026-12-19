import { notFound } from "next/navigation";
import PricingTable from "@/components/PricingTable";
import { getDictionary, hasLocale } from "../dictionaries";

export default async function PricingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).pricing;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">{t.title}</h1>
      <p className="mt-2 text-slate-600">{t.subtitle}</p>

      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">{t.note}</p>

      <div className="mt-6">
        <PricingTable
          lang={lang}
          defaultCurrency={lang === "fr" ? "XOF" : "USD"}
          dict={{
            currencyLabel: t.currencyLabel,
            perMonth: t.perMonth,
            popular: t.popular,
            choose: t.choose,
            plans: t.plans,
            lines: t.lines,
          }}
        />
      </div>

      <p className="mt-6 text-sm text-slate-600">{t.creditsHelp}</p>
      <p className="mt-1 text-xs text-slate-500">{t.notes}</p>
    </div>
  );
}
