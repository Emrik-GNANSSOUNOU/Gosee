import Image from "next/image";
import Link from "next/link";
import { CATEGORY_ICONS, type Lieu } from "@gosee/shared";
import { lieuImageProps } from "@/lib/images";

// Accueil façon Netflix : une rangée = un thème, qui défile sur le côté au
// lieu d'une longue liste verticale. Sans hook, utilisable côté serveur comme
// dans un composant client (RangeeAutourDeMoi).

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
}

export function AfficheLieu({
  lieu,
  distanceKm,
  enGrille = false,
}: {
  lieu: Lieu;
  distanceKm?: number | null;
  // Dans une grille (pages catégorie), la carte prend la largeur de sa case.
  enGrille?: boolean;
}) {
  return (
    <Link
      href={`/lieux/${lieu.slug}`}
      className={`group relative block overflow-hidden rounded-xl bg-neutral-800 ring-1 ring-white/5 ${
        enGrille ? "w-full" : "w-36 shrink-0 snap-start sm:w-48"
      }`}
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          {...lieuImageProps(lieu)}
          alt={lieu.nom}
          fill
          sizes={enGrille ? "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" : "(min-width: 640px) 192px, 144px"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
        {distanceKm != null && (
          <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur">
            📍 {formatDistance(distanceKm)}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-2.5">
          <p className="line-clamp-2 text-sm font-bold leading-snug text-white">{lieu.nom}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/70">
            <span aria-hidden>{CATEGORY_ICONS[lieu.category]}</span>
            {lieu.department && <span className="truncate">{lieu.department}</span>}
            {lieu.rating != null && (
              <span className="shrink-0">
                <span aria-hidden>★</span> {lieu.rating.toFixed(1)}
              </span>
            )}
          </p>
        </div>
      </div>
    </Link>
  );
}

export function RangeeLieux({
  titre,
  lieux,
  voirToutHref,
  distances,
}: {
  titre: string;
  lieux: Lieu[];
  voirToutHref?: string;
  distances?: Map<string, number | null>;
}) {
  if (lieux.length === 0) return null;
  return (
    <section className="mt-7">
      <div className="mb-2.5 flex items-baseline justify-between gap-3 px-4 sm:px-6">
        <h2 className="text-lg font-bold text-white sm:text-xl">{titre}</h2>
        {voirToutHref && (
          <Link href={voirToutHref} className="shrink-0 text-sm font-medium text-white/60 hover:text-white">
            Voir tout ›
          </Link>
        )}
      </div>
      <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:gap-3 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
        {lieux.map((lieu) => (
          <AfficheLieu key={lieu.id} lieu={lieu} distanceKm={distances?.get(lieu.id)} />
        ))}
      </div>
    </section>
  );
}
