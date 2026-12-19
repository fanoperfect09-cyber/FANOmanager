"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";

type Props = {
  lang: string;
  labels: {
    appName: string;
    home: string;
    guide: string;
    pricing: string;
    dashboard: string;
    login: string;
    signup: string;
    menu: string;
    closeMenu: string;
    language: string;
  };
};

export default function Header({ lang, labels }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${lang}`, label: labels.home },
    { href: `/${lang}/guide`, label: labels.guide },
    { href: `/${lang}/pricing`, label: labels.pricing },
    { href: `/${lang}/dashboard`, label: labels.dashboard },
  ];

  // Adresse de la même page dans l'autre langue.
  const otherLang = lang === "fr" ? "en" : "fr";
  const rest = pathname.replace(/^\/(fr|en)/, "");
  const otherHref = `/${otherLang}${rest}`;

  function rememberLanguage() {
    document.cookie = `NEXT_LOCALE=${otherLang}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-bold text-slate-900">
          <Logo />
          <span>{labels.appName}</span>
        </Link>

        {/* Navigation sur grand écran */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 ${
                pathname === l.href ? "text-teal-700" : "text-slate-700"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={otherHref}
            onClick={rememberLanguage}
            hrefLang={otherLang}
            aria-label={`${labels.language}: ${otherLang.toUpperCase()}`}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            {otherLang.toUpperCase()}
          </Link>
          <Link
            href={`/${lang}/login`}
            className="hidden rounded-lg px-3 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50 md:block"
          >
            {labels.login}
          </Link>
          <Link
            href={`/${lang}/signup`}
            className="hidden rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 md:block"
          >
            {labels.signup}
          </Link>
          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? labels.closeMenu : labels.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {/* Menu sur téléphone */}
      {open && (
        <nav id="menu-mobile" className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden" aria-label="Menu">
          <ul className="flex flex-col py-2">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-100"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link
              href={`/${lang}/login`}
              onClick={() => setOpen(false)}
              className="rounded-lg border border-teal-700 px-4 py-3 text-center font-semibold text-teal-700"
            >
              {labels.login}
            </Link>
            <Link
              href={`/${lang}/signup`}
              onClick={() => setOpen(false)}
              className="rounded-lg bg-teal-700 px-4 py-3 text-center font-semibold text-white"
            >
              {labels.signup}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
