import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, locales } from "../../dictionaries";

const docs = ["terms", "privacy", "refund"] as const;
type Doc = (typeof docs)[number];

export function generateStaticParams() {
  return locales.flatMap((lang) => docs.map((doc) => ({ lang, doc })));
}

export default async function LegalPage({ params }: { params: Promise<{ lang: string; doc: string }> }) {
  const { lang, doc } = await params;
  if (!hasLocale(lang) || !(docs as readonly string[]).includes(doc)) notFound();
  const t = getDictionary(lang).legal;

  // Phase 9 : ces textes viendront de la base de données et tu pourras les modifier toi-même.
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-slate-900">{t[doc as Doc]}</h1>
      <p className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-slate-800">{t.placeholder}</p>
      <Link href={`/${lang}`} className="mt-6 inline-block font-semibold text-teal-700 hover:underline">
        {t.back}
      </Link>
    </div>
  );
}
