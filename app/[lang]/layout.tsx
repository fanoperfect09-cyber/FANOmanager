import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getDictionary, hasLocale, locales } from "./dictionaries";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { languages: { fr: "/fr", en: "/en" } },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header
          lang={lang}
          labels={{
            appName: dict.common.appName,
            home: dict.nav.home,
            guide: dict.nav.guide,
            pricing: dict.nav.pricing,
            dashboard: dict.nav.dashboard,
            login: dict.common.login,
            signup: dict.common.signup,
            menu: dict.common.menu,
            closeMenu: dict.common.closeMenu,
            language: dict.common.language,
          }}
        />
        <main className="flex-1">{children}</main>
        <Footer
          lang={lang}
          labels={{
            appName: dict.common.appName,
            rights: dict.footer.rights,
            terms: dict.footer.terms,
            privacy: dict.footer.privacy,
            refund: dict.footer.refund,
          }}
        />
      </body>
    </html>
  );
}
