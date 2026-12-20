import {
  AMBIANCE_LABELS,
  DUREE_LABELS,
  IDEAL_POUR_LABELS,
  PRICE_LEVEL_LABELS,
  PRICE_LEVEL_RANGES,
  type Lieu,
} from "@gosee/shared";

export function InfosPratiques({ lieu }: { lieu: Lieu }) {
  const tags = lieu.tags ?? [];
  const idealPour = lieu.ideal_pour ?? [];

  if (!lieu.price_level && !lieu.duree && tags.length === 0 && idealPour.length === 0) {
    return null;
  }

  return (
    <section className="mt-6 rounded-xl border border-white/10 bg-neutral-900 p-4 shadow-sm">
      <h2 className="text-base font-bold text-white">Infos pratiques</h2>

      <div className="mt-3 grid grid-cols-2 gap-3">
        {lieu.price_level && (
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-orange-400">Budget</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              {PRICE_LEVEL_LABELS[lieu.price_level]}
            </p>
            {PRICE_LEVEL_RANGES[lieu.price_level] && (
              <p className="text-xs text-white/70">{PRICE_LEVEL_RANGES[lieu.price_level]}</p>
            )}
          </div>
        )}
        {lieu.duree && (
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs font-medium uppercase tracking-wide text-amber-400">Durée</p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              {DUREE_LABELS[lieu.duree]}
            </p>
          </div>
        )}
      </div>

      {lieu.prix && <p className="mt-3 text-sm text-white/80">{lieu.prix}</p>}

      {tags.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-white/60">Ambiance</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90"
              >
                {AMBIANCE_LABELS[tag] ?? tag}
              </li>
            ))}
          </ul>
        </div>
      )}

      {idealPour.length > 0 && (
        <div className="mt-4">
          <p className="text-xs font-medium uppercase tracking-wide text-white/60">Idéal</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {idealPour.map((p) => (
              <li
                key={p}
                className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-medium text-white/90"
              >
                {IDEAL_POUR_LABELS[p] ?? p}
              </li>
            ))}
          </ul>
        </div>
      )}

      {lieu.infos_estimees && (
        <p className="mt-4 text-xs text-white/60">
          Budget et durée estimés par Gosee (pas de tarif public trouvé) — à confirmer sur place.
        </p>
      )}
    </section>
  );
}
