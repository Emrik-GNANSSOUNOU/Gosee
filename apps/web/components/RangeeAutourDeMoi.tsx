"use client";

import { useState } from "react";
import { distanceToLieu, sortByDistance, type Coordinates, type Lieu } from "@gosee/shared";
import { RangeeLieux } from "./RangeeLieux";

type Status = "idle" | "loading" | "denied" | "unsupported";

// « Autour de moi » sur l'accueil : un bouton, puis une rangée des lieux les
// plus proches (position demandée seulement au clic, jamais au chargement).
export function RangeeAutourDeMoi({ lieux }: { lieux: Lieu[] }) {
  const [position, setPosition] = useState<Coordinates | null>(null);
  const [status, setStatus] = useState<Status>("idle");

  function demanderPosition() {
    if (!("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setStatus("idle");
      },
      () => setStatus("denied"),
      { enableHighAccuracy: false, timeout: 10_000 },
    );
  }

  if (position) {
    const proches = sortByDistance(lieux, position).slice(0, 15);
    const distances = new Map(proches.map((l) => [l.id, distanceToLieu(l, position)]));
    return <RangeeLieux titre="📍 Autour de moi" lieux={proches} distances={distances} />;
  }

  return (
    <div className="mt-7 px-4 sm:px-6">
      <button
        type="button"
        onClick={demanderPosition}
        disabled={status === "loading"}
        className="flex w-full items-center gap-3 rounded-xl bg-white/10 p-3.5 text-left ring-1 ring-white/10 transition-colors hover:bg-white/15 disabled:opacity-70"
      >
        <span aria-hidden className="text-2xl">📍</span>
        <span className="flex-1">
          <span className="block font-bold text-white">
            {status === "loading" ? "Localisation en cours…" : "Autour de moi"}
          </span>
          <span className="block text-sm text-white/60">Les lieux les plus proches de toi</span>
        </span>
        <span aria-hidden className="text-white/60">›</span>
      </button>
      {status === "denied" && (
        <p className="mt-1.5 text-xs text-white/50">
          Localisation refusée : autorise-la dans les réglages de ton navigateur.
        </p>
      )}
      {status === "unsupported" && (
        <p className="mt-1.5 text-xs text-white/50">
          La géolocalisation n&apos;est pas disponible sur cet appareil.
        </p>
      )}
    </div>
  );
}
