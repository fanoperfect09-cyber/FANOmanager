import { notFound } from "next/navigation";
import DashboardView from "@/components/DashboardView";
import { getDictionary, hasLocale } from "../dictionaries";

export default async function DashboardPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <DashboardView
      lang={lang}
      t={{
        ...dict.dashboard,
        logout: dict.common.logout,
        soon: dict.common.soon,
        login: dict.common.login,
        notConfigured: dict.auth.notConfigured,
      }}
    />
  );
}
