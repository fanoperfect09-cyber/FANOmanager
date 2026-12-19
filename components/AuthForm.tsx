"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase/client";

type Props = {
  lang: string;
  mode: "login" | "signup";
  t: {
    loginTitle: string;
    signupTitle: string;
    name: string;
    email: string;
    password: string;
    passwordHint: string;
    loginButton: string;
    signupButton: string;
    loading: string;
    noAccount: string;
    haveAccount: string;
    checkEmail: string;
    errorGeneric: string;
    errorCredentials: string;
    errorExists: string;
    errorWeak: string;
    notConfigured: string;
    login: string;
    signup: string;
  };
};

export default function AuthForm({ lang, mode, t }: Props) {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [checkEmail, setCheckEmail] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError(t.errorWeak);
      return;
    }
    setBusy(true);
    try {
      const supabase = getSupabase();
      if (mode === "login") {
        const { error: err } = await supabase.auth.signInWithPassword({ email, password });
        if (err) {
          setError(err.message.toLowerCase().includes("invalid") ? t.errorCredentials : t.errorGeneric);
          return;
        }
        router.push(`/${lang}/dashboard`);
        router.refresh();
      } else {
        const { data, error: err } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name.trim(), lang },
            emailRedirectTo: `${window.location.origin}/${lang}/dashboard`,
          },
        });
        if (err) {
          setError(err.message.toLowerCase().includes("already") ? t.errorExists : t.errorGeneric);
          return;
        }
        if (data.session) {
          router.push(`/${lang}/dashboard`);
          router.refresh();
        } else {
          setCheckEmail(true);
        }
      }
    } catch {
      setError(t.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600";

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-extrabold text-slate-900">{mode === "login" ? t.loginTitle : t.signupTitle}</h1>

        {!configured && (
          <p role="status" className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">
            {t.notConfigured}
          </p>
        )}

        {checkEmail ? (
          <p role="status" className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4 text-slate-800">
            {t.checkEmail}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
            {mode === "signup" && (
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-slate-800">
                  {t.name}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-slate-800">
                {t.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="password" className="text-sm font-semibold text-slate-800">
                {t.password}
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-describedby="password-hint"
                className={inputClass}
              />
              {mode === "signup" && (
                <p id="password-hint" className="mt-1 text-xs text-slate-500">
                  {t.passwordHint}
                </p>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || !configured}
              className="w-full rounded-xl bg-teal-700 px-5 py-3.5 text-base font-bold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {busy ? t.loading : mode === "login" ? t.loginButton : t.signupButton}
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-600">
          {mode === "login" ? t.noAccount : t.haveAccount}{" "}
          <Link
            href={`/${lang}/${mode === "login" ? "signup" : "login"}`}
            className="font-semibold text-teal-700 hover:underline"
          >
            {mode === "login" ? t.signup : t.login}
          </Link>
        </p>
      </div>
    </div>
  );
}
