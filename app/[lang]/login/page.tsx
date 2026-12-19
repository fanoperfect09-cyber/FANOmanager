import { notFound } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { getDictionary, hasLocale } from "../dictionaries";

export default async function LoginPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return <AuthForm lang={lang} mode="login" t={{ ...dict.auth, login: dict.common.login, signup: dict.common.signup }} />;
}
