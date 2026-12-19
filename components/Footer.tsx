import Link from "next/link";
import Logo from "./Logo";

type Props = {
  lang: string;
  labels: { appName: string; rights: string; terms: string; privacy: string; refund: string };
};

export default function Footer({ lang, labels }: Props) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Logo className="h-6 w-6" />
          <span>
            © {new Date().getFullYear()} {labels.appName}. {labels.rights}
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <Link href={`/${lang}/legal/terms`} className="hover:text-teal-700 hover:underline">
              {labels.terms}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/legal/privacy`} className="hover:text-teal-700 hover:underline">
              {labels.privacy}
            </Link>
          </li>
          <li>
            <Link href={`/${lang}/legal/refund`} className="hover:text-teal-700 hover:underline">
              {labels.refund}
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
