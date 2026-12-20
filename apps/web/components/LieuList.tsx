"use client";

import { useMemo, useState } from "react";
import {
  distanceToLieu,
  filterByRadius,
  sortByDistance,
  type Category,
  type Coordinates,
  type Lieu,
} from "@gosee/shared";
import { CategoryFilter } from "./CategoryFilter";
import { GeoFilter } from "./GeoFilter";
import { AfficheLieu } from "./RangeeLieux";

// `lieux` arrive déjà filtré par catégorie (chaque catégorie est sa propre
// page) ; ce composant ne gère que le filtre « Autour de moi ».
export function LieuList({
  lieux,
  activeCategory,
  categories,
}: {
  lieux: Lieu[];
  activeCategory: Category | "all";
  categories?: Category[];
}) {
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [radiusKm, setRadiusKm] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const byRadius = filterByRadius(lieux, position, radiusKm);
    return sortByDistance(byRadius, position);
  }, [lieux, position, radiusKm]);

  return (
    <div>
      <GeoFilter
        position={position}
        radiusKm={radiusKm}
        onPositionChange={setPosition}
        onRadiusChange={setRadiusKm}
      />
      <CategoryFilter active={activeCategory} disponibles={categories} />

      <h2 className="sr-only">Lieux</h2>
      <p className="mt-4 text-sm text-white/60">
        {filtered.length} lieu{filtered.length > 1 ? "x" : ""}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {filtered.map((lieu) => (
          <AfficheLieu
            key={lieu.id}
            lieu={lieu}
            enGrille
            distanceKm={position ? distanceToLieu(lieu, position) : null}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-8 text-center text-white/60">
          Aucun lieu ne correspond à ces critères pour le moment.
        </p>
      )}
    </div>
  );
}
