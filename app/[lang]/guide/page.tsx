import { notFound } from "next/navigation";
import GuideStepper from "@/components/GuideStepper";
import { getDictionary, hasLocale } from "../dictionaries";

export default async function GuidePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.guide;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">{t.title}</h1>
      <p className="mt-2 mb-6 text-slate-600">{t.intro}</p>
      <GuideStepper
        lang={lang}
        steps={t.steps}
        labels={{
          stepLabel: t.stepLabel,
          next: dict.common.next,
          prev: dict.common.prev,
          finish: dict.common.finish,
          startAccount: dict.common.signup,
        }}
      />
    </div>
  );
}
