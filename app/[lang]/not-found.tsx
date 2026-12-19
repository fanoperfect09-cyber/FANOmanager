import Link from "next/link";

// Une page "introuvable" ne connaît pas la langue du visiteur : elle s'écrit donc dans les deux.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-teal-700">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page introuvable · Page not found</h1>
      <p className="mt-2 text-slate-600">
        Cette page n&apos;existe pas ou a été déplacée. <br />
        This page doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/fr" className="rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800">
          Accueil
        </Link>
        <Link href="/en" className="rounded-xl border-2 border-teal-700 px-5 py-3 font-bold text-teal-700 hover:bg-teal-50">
          Home
        </Link>
      </div>
    </div>
  );
}
