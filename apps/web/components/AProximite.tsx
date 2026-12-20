import { lieuxProches, type Lieu } from "@gosee/shared";
import { RangeeLieux } from "./RangeeLieux";

// Maillage interne : chaque fiche renvoie vers les lieux voisins, ce qui
// aide Google à découvrir les fiches et donne une suite à la visite.
// Présenté comme une rangée de l'accueil (défilement horizontal).
export function AProximite({ lieu, lieux }: { lieu: Lieu; lieux: Lieu[] }) {
  const proches = lieuxProches(lieu, lieux, 10);
  if (proches.length === 0) return null;
  const distances = new Map(proches.map(({ lieu: l, distanceKm }) => [l.id, distanceKm]));
  return (
    <div className="-mx-4 sm:-mx-6">
      <RangeeLieux titre="À proximité" lieux={proches.map(({ lieu: l }) => l)} distances={distances} />
    </div>
  );
}
