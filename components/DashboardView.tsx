"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";

type Props = {
  lang: string;
  t: {
    title: string;
    hello: string;
    intro: string;
    loading: string;
    cards: { title: string; text: string }[];
    guideButton: string;
    logout: string;
    soon: string;
    login: string;
    notConfigured: string;
  };
};

const cardIcons = ["store", "book", "bot", "chart"];

export default function DashboardView({ lang, t }: Props) {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [state, setState] = useState<"loading" | "ready" | "anonymous">(configured ? "loading" : "anonymous");
  const [name, setName] = useState("");

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabase();
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) {
        router.replace(`/${lang}/login`);
        setState("anonymous");
        return;
      }
      const meta = data.user.user_metadata as { full_name?: string } | undefined;
      setName(meta?.full_name || data.user.email?.split("@")[0] || "");
      setState("ready");
    });
  }, [configured, lang, router]);

  async function logout() {
    await getSupabase().auth.signOut();
    router.push(`/${lang}`);
    router.refresh();
  }

  if (!configured) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10">
        <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">
          {t.notConfigured}
        </p>
        <Link href={`/${lang}/login`} className="mt-4 inline-block font-semibold text-teal-700 hover:underline">
          {t.login}
        </Link>
      </div>
    );
  }

  if (state !== "ready") {
    return <p className="mx-auto max-w-2xl px-4 py-10 text-slate-600">{t.loading}</p>;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">
            {t.hello}
            {name ? `, ${name}` : ""} !
          </h1>
          <p className="mt-2 max-w-xl text-slate-600">{t.intro}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
        >
          {t.logout}
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {t.cards.map((c, i) => (
          <article key={c.title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
              <Icon name={cardIcons[i] ?? "check"} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">{c.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{c.text}</p>
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                {t.soon}
              </span>
            </div>
          </article>
        ))}
      </div>

      <Link
        href={`/${lang}/guide`}
        className="mt-8 inline-block rounded-xl bg-teal-700 px-6 py-3 font-bold text-white hover:bg-teal-800"
      >
        {t.guideButton}
      </Link>
    </div>
  );
}
