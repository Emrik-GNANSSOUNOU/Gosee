import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

// Remplace la page 404 par défaut de Next.js (en anglais).
export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center bg-neutral-50">
      <div className="mx-auto max-w-md px-4 py-12 text-center">
        <p className="text-5xl" aria-hidden>
          🧭
        </p>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-neutral-900">
          Cette page n&apos;existe pas
        </h1>
        <p className="mt-2 text-neutral-600">
          Le lien est peut-être ancien ou mal recopié. Il reste plein de choses à découvrir.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Voir tous les lieux
          </Link>
          <Link
            href="/recommandations"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 ring-1 ring-neutral-900/10 hover:bg-neutral-100"
          >
            Trouver une idée de sortie
          </Link>
        </div>
      </div>
    </main>
  );
}
