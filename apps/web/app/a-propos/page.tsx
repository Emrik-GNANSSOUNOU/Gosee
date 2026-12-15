import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Gosee aide à trouver quoi faire : lieux, activités, loisirs et hôtels, autour de soi ou selon son budget et son temps.",
  alternates: { canonical: absoluteUrl("/a-propos") },
};

export default function AProposPage() {
  return (
    <main className="min-h-screen bg-neutral-50 pb-10">
      <div className="mx-auto max-w-2xl px-4 py-6">
        <Link href="/" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
          ← Retour
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl">
          À propos de Gosee
        </h1>

        <div className="mt-4 space-y-4 text-neutral-700">
          <p>
            Gosee aide à transformer un « je ne sais pas quoi faire » en une vraie idée de sortie.
            Sites touristiques, activités, loisirs et hôtels : chaque lieu a sa fiche, sa position
            sur la carte et l&apos;itinéraire pour s&apos;y rendre.
          </p>
          <p>
            Vous pouvez chercher ce qu&apos;il y a autour de vous, ou indiquer votre budget, votre
            temps et avec qui vous sortez pour recevoir des suggestions adaptées.
          </p>
          <p>
            Les informations pratiques (horaires, prix, contacts) sont vérifiées au mieux, mais
            elles peuvent changer. Quand une information est estimée, la fiche le signale :
            pensez à confirmer auprès du lieu avant de vous déplacer.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-emerald-700 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Voir tous les lieux
          </Link>
          <Link
            href="/recommandations"
            className="rounded-full bg-white px-5 py-2.5 text-center text-sm font-semibold text-neutral-800 ring-1 ring-neutral-900/10 hover:bg-neutral-100"
          >
            Trouver une idée de sortie
          </Link>
        </div>
      </div>
    </main>
  );
}
