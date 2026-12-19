import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  CATEGORY_PLURAL_LABELS,
  type Category,
  type Lieu,
} from "@gosee/shared";
import { categoryHref } from "@/components/CategoryFilter";
import { RangeeAutourDeMoi } from "@/components/RangeeAutourDeMoi";
import { RangeeLieux } from "@/components/RangeeLieux";
import { categoriesDisponibles, dansLePaysPrincipal } from "@/lib/categories";
import { lieuImageProps } from "@/lib/images";
import { getAllLieux } from "@/lib/lieux";
import { absoluteUrl } from "@/lib/seo";

// ISR (cf. REVALIDATE_SECONDS) : plus de fetch Supabase à chaque visite, et
// la dernière version reste servie si la base est en pause. Les anciennes
// URL /?category=X redirigent vers /categorie/<slug> (next.config.ts).
export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl("/") },
};

// Ordre des rangées : ce qu'on vient voir d'abord, l'hébergement en dernier.
const ORDRE_RANGEES: Category[] = ["site_touristique", "activite", "loisir", "restaurant", "hotel"];
const TAILLE_RANGEE = 15;

const aPhoto = (l: Lieu) => Boolean(l.photos?.length);

// Vraie photo d'abord, puis la mieux notée : une rangée ne doit pas s'ouvrir
// sur des visuels de remplacement.
function parAttrait(a: Lieu, b: Lieu): number {
  return (
    Number(aPhoto(b)) - Number(aPhoto(a)) ||
    (b.rating ?? 0) - (a.rating ?? 0) ||
    (b.reviews_count ?? 0) - (a.reviews_count ?? 0)
  );
}

export default async function HomePage() {
  const lieux = await getAllLieux();
  const pays = dansLePaysPrincipal(lieux);
  const categories = categoriesDisponibles(lieux);

  // Incontournables : on alterne les catégories (le meilleur site, la
  // meilleure activité, le meilleur loisir...) pour ne pas recopier le début
  // de la rangée « Sites touristiques ».
  const parCategorie = ORDRE_RANGEES.filter((c) => c !== "hotel").map((c) =>
    lieux.filter((l) => l.category === c && aPhoto(l)).sort(parAttrait),
  );
  const incontournables: Lieu[] = [];
  for (let i = 0; incontournables.length < TAILLE_RANGEE && parCategorie.some((g) => i < g.length); i++) {
    for (const groupe of parCategorie) {
      if (groupe[i] && incontournables.length < TAILLE_RANGEE) incontournables.push(groupe[i]);
    }
  }
  // L'affiche change chaque jour parmi les 5 sites les plus attrayants (des
  // photos de lieux, plus parlantes en grand que celles d'une activité).
  const candidatsAffiche = (parCategorie[0]?.length ? parCategorie[0] : incontournables).slice(0, 5);
  const jour = Math.floor(Date.now() / 86_400_000);
  const affiche = candidatsAffiche.length ? candidatsAffiche[jour % candidatsAffiche.length] : null;

  return (
    <main className="min-h-screen bg-neutral-950 pb-12 text-white">
      <section className="relative">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-900 sm:aspect-[16/7]">
          {affiche && (
            <Image
              {...lieuImageProps(affiche)}
              alt={affiche.nom}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-black/60" />

          <header className="absolute inset-x-0 top-0 px-4 pt-4 sm:px-6">
            <div className="flex items-center justify-between">
              <p className="text-2xl font-black tracking-tight text-orange-500">GOSEE</p>
              <Link href="/a-propos" className="text-sm font-medium text-white/80 hover:text-white">
                À propos
              </Link>
            </div>
            <h1 className="mt-1 text-sm font-medium text-white/80">
              Que faire {pays} ? Lieux, activités et sorties à découvrir
            </h1>
            <nav
              aria-label="Catégories"
              className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((c) => (
                <Link
                  key={c}
                  href={categoryHref(c)}
                  className="shrink-0 rounded-full border border-white/30 bg-black/30 px-3.5 py-1 text-sm font-medium text-white backdrop-blur hover:bg-white/20"
                >
                  {CATEGORY_PLURAL_LABELS[c]}
                </Link>
              ))}
            </nav>
          </header>

          {affiche && (
            <div className="absolute inset-x-0 bottom-0 px-4 pb-6 sm:px-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                <span aria-hidden>{CATEGORY_ICONS[affiche.category]}</span>{" "}
                {CATEGORY_LABELS[affiche.category]}
                {affiche.department && ` · ${affiche.department}`}
              </p>
              <h2 className="mt-1 text-3xl font-extrabold leading-tight sm:text-5xl">{affiche.nom}</h2>
              {affiche.description && (
                <p className="mt-2 line-clamp-2 max-w-xl text-sm text-white/80 sm:text-base">
                  {affiche.description}
                </p>
              )}
              <div className="mt-4 flex gap-2.5">
                <Link
                  href={`/lieux/${affiche.slug}`}
                  className="rounded-md bg-white px-5 py-2 font-bold text-neutral-900 hover:bg-white/85"
                >
                  Découvrir
                </Link>
                <Link
                  href="/creer-ma-sortie"
                  className="rounded-md bg-white/20 px-5 py-2 font-bold text-white backdrop-blur hover:bg-white/30"
                >
                  🗺️ Créer ma sortie
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="mt-2 px-4 sm:px-6">
        <Link
          href="/recommandations"
          className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 p-3.5 transition-transform active:scale-[0.99]"
        >
          <span aria-hidden className="text-2xl">✨</span>
          <span className="flex-1">
            <span className="block font-bold">Je ne sais pas quoi faire</span>
            <span className="block text-sm text-white/90">Budget, temps, avec qui : on te trouve l&apos;idée</span>
          </span>
          <span aria-hidden>›</span>
        </Link>
      </div>

      <RangeeAutourDeMoi lieux={lieux} />

      <RangeeLieux titre="Les incontournables" lieux={incontournables} />
      {ORDRE_RANGEES.filter((c) => categories.includes(c)).map((c) => (
        <RangeeLieux
          key={c}
          titre={`${CATEGORY_ICONS[c]} ${CATEGORY_PLURAL_LABELS[c]}`}
          lieux={lieux.filter((l) => l.category === c).sort(parAttrait).slice(0, TAILLE_RANGEE)}
          voirToutHref={categoryHref(c)}
        />
      ))}
    </main>
  );
}
