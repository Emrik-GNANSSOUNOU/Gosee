"use client";

import { useState } from "react";
import {
  formatDistance,
  formatDuree,
  formatHeure,
  type Etape,
  type Lieu,
} from "@gosee/shared";
import { LieuCompactCard } from "./LieuCompactCard";

const ICONE = { visite: "📍", repas: "🍽️", nuit: "🛏️" } as const;

interface EtapeSortieProps {
  etape: Etape;
  index: number;
  total: number;
  alternatives: Lieu[];
  onRemplacer: (slug: string) => void;
  onSupprimer: () => void;
  onDeplacer: (sens: -1 | 1) => void;
}

export function EtapeSortie({
  etape,
  index,
  total,
  alternatives,
  onRemplacer,
  onSupprimer,
  onDeplacer,
}: EtapeSortieProps) {
  const [choix, setChoix] = useState(false);
  const { lieu } = etape;

  return (
    <li className="relative pl-8">
      {/* Fil vertical de la frise */}
      <span aria-hidden className="absolute left-3 top-0 h-full w-px bg-neutral-800" />
      <span
        aria-hidden
        className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-sm ring-2 ring-orange-400"
      >
        {ICONE[etape.type]}
      </span>

      {etape.trajet && (
        <p className="mb-1 text-xs text-white/60">
          {etape.trajet.km < 1.2 ? "🚶" : "🚗"} ≈ {formatDuree(etape.trajet.minutes)} ·{" "}
          {formatDistance(etape.trajet.km)}
        </p>
      )}

      <p className="text-sm font-semibold text-white">
        {formatHeure(etape.debut)}
        {etape.type !== "nuit" && ` – ${formatHeure(etape.fin)}`}
        <span className="ml-1 font-normal text-white/60">
          {etape.type === "repas" ? "Pause repas" : etape.type === "nuit" ? "Nuit sur place" : ""}
        </span>
      </p>

      <div className="mt-1.5">
        {lieu ? (
          <LieuCompactCard
            lieu={lieu}
            chips={
              etape.type === "repas"
                ? [lieu.category === "restaurant" ? "Restaurant" : "Restaurant sur place"]
                : [
                    ...(etape.type === "visite" ? [formatDuree(etape.fin - etape.debut)] : []),
                    ...(lieu.prix && lieu.prix.length < 40 ? [lieu.prix] : []),
                  ]
            }
          />
        ) : (
          <div className="rounded-2xl border border-dashed border-white/20 bg-neutral-900 p-3 text-sm text-white/70">
            Pas encore de restaurant référencé à proximité : prévoyez une pause dans un maquis
            du coin.
          </div>
        )}
      </div>

      <div className="mt-2 flex flex-wrap gap-2 text-xs font-medium">
        {alternatives.length > 0 && (
          <button
            type="button"
            onClick={() => setChoix((v) => !v)}
            className="rounded-full bg-orange-500/15 px-3 py-1.5 text-orange-300 hover:bg-orange-500/25"
          >
            {choix ? "Fermer" : "Remplacer"}
          </button>
        )}
        <button
          type="button"
          onClick={() => onDeplacer(-1)}
          disabled={index === 0}
          aria-label="Monter l'étape"
          className="rounded-full bg-white/10 px-3 py-1.5 text-white/80 disabled:opacity-40"
        >
          ↑
        </button>
        <button
          type="button"
          onClick={() => onDeplacer(1)}
          disabled={index === total - 1}
          aria-label="Descendre l'étape"
          className="rounded-full bg-white/10 px-3 py-1.5 text-white/80 disabled:opacity-40"
        >
          ↓
        </button>
        <button
          type="button"
          onClick={onSupprimer}
          className="rounded-full bg-white/10 px-3 py-1.5 text-white/80 hover:bg-red-500/15 hover:text-red-300"
        >
          Retirer
        </button>
      </div>

      {choix && (
        <ul className="mt-2 flex flex-col gap-2">
          {alternatives.map((alt) => (
            <li key={alt.slug}>
              <button
                type="button"
                onClick={() => {
                  setChoix(false);
                  onRemplacer(alt.slug);
                }}
                className="w-full rounded-xl border border-white/10 bg-neutral-900 px-3 py-2 text-left text-sm hover:border-orange-500/40"
              >
                <span className="font-semibold text-white">{alt.nom}</span>
                {alt.address && <span className="block text-xs text-white/60">{alt.address}</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
