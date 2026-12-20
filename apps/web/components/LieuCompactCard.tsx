import Image from "next/image";
import Link from "next/link";
import { CATEGORY_LABELS, type Lieu } from "@gosee/shared";
import { lieuImageProps } from "@/lib/images";

// Carte horizontale compacte (vignette + titre + pastilles), pour les listes
// courtes : recommandations, « À proximité ».
export function LieuCompactCard({
  lieu,
  chips,
  badge,
}: {
  lieu: Lieu;
  chips: string[];
  badge?: string;
}) {
  return (
    <Link
      href={`/lieux/${lieu.slug}`}
      className="group flex gap-3 overflow-hidden rounded-2xl bg-neutral-900 p-3 shadow-sm ring-1 ring-white/10 transition-shadow hover:shadow-lg"
    >
      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-white/10 sm:h-28 sm:w-28">
        <Image
          {...lieuImageProps(lieu)}
          alt={lieu.nom}
          fill
          sizes="112px"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {badge && (
          <span className="absolute left-1.5 top-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-orange-500 px-1.5 text-xs font-bold text-white shadow">
            {badge}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-white/60">
          {CATEGORY_LABELS[lieu.category]}
          {lieu.department && ` · ${lieu.department}`}
        </p>
        <p className="mt-0.5 font-bold leading-snug text-white">{lieu.nom}</p>
        <ul className="mt-1.5 flex flex-wrap gap-1">
          {chips.map((chip) => (
            <li
              key={chip}
              className="rounded-full bg-orange-500/15 px-2 py-0.5 text-xs font-medium text-orange-300"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
