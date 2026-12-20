import type { Metadata } from "next";
import Link from "next/link";
import { EnTete } from "@/components/EnTete";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

// Remplace la page 404 par défaut de Next.js (en anglais).
export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col bg-neutral-950">
      <EnTete />
      <div className="mx-auto my-auto max-w-md px-4 py-12 text-center">
        <p className="text-5xl" aria-hidden>
          🧭
        </p>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
          Cette page n&apos;existe pas
        </h1>
        <p className="mt-2 text-white/70">
          Le lien est peut-être ancien ou mal recopié. Il reste plein de choses à découvrir.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Voir tous les lieux
          </Link>
          <Link
            href="/recommandations"
            className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-white/90 ring-1 ring-white/10 hover:bg-white/10"
          >
            Trouver une idée de sortie
          </Link>
        </div>
      </div>
    </main>
  );
}
