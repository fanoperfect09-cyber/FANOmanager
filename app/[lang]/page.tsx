import Link from "next/link";
import { notFound } from "next/navigation";
import Icon from "@/components/Icon";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).home;

  return (
    <>
      {/* Bandeau d'accueil */}
      <section className="bg-gradient-to-b from-teal-700 to-teal-800 text-white">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:py-20">
          <span className="inline-block rounded-full bg-amber-400 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">
            {t.badge}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-teal-50 sm:text-xl">{t.subtitle}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/${lang}/signup`}
              className="rounded-xl bg-amber-400 px-6 py-3.5 text-center text-base font-bold text-slate-900 hover:bg-amber-300"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              href={`/${lang}/guide`}
              className="rounded-xl border-2 border-white/70 px-6 py-3.5 text-center text-base font-semibold text-white hover:bg-white/10"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Message de bienvenue */}
      <section className="mx-auto max-w-5xl px-4 pt-10">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
          <h2 className="text-lg font-bold text-slate-900">{t.welcomeTitle}</h2>
          <p className="mt-2 text-slate-700">{t.welcomeText}</p>
        </div>
      </section>

      {/* Les deux modes */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t.modesTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[t.modeA, t.modeB].map((m) => (
            <article key={m.tag} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">{m.tag}</span>
              <h3 className="mt-3 text-xl font-bold text-slate-900">{m.title}</h3>
              <p className="mt-2 text-slate-600">{m.text}</p>
              <ul className="mt-4 space-y-2">
                {m.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm text-slate-700">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Fonctions */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{t.featuresTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {t.features.map((f) => (
            <article key={f.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon name={f.icon} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">{f.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Confiance */}
      <section className="mx-auto max-w-5xl px-4 pt-12">
        <div className="rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
          <h2 className="text-xl font-bold sm:text-2xl">{t.trustTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.trustPoints.map((p) => (
              <li key={p} className="flex gap-3">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appel final */}
      <section className="mx-auto max-w-5xl px-4 pt-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900">{t.finalTitle}</h2>
        <p className="mt-2 text-slate-600">{t.finalText}</p>
        <Link
          href={`/${lang}/signup`}
          className="mt-6 inline-block rounded-xl bg-teal-700 px-8 py-3.5 font-bold text-white hover:bg-teal-800"
        >
          {t.ctaPrimary}
        </Link>
      </section>
    </>
  );
}
