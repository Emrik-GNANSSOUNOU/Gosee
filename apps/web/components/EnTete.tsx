import Link from "next/link";

// Barre du haut commune à toutes les pages, reprise de l'accueil : logo
// GOSEE (retour à l'accueil) et lien « À propos ». `surPhoto` la pose par-dessus
// une grande photo (fiche lieu) au lieu de la placer au-dessus du contenu.
export function EnTete({ surPhoto = false }: { surPhoto?: boolean }) {
  return (
    <header
      className={`${surPhoto ? "absolute inset-x-0 top-0 z-10" : ""} flex items-center justify-between px-4 pt-4 sm:px-6`}
    >
      <Link href="/" className="text-2xl font-black tracking-tight text-orange-500 drop-shadow-sm">
        GOSEE
      </Link>
      <Link href="/a-propos" className="text-sm font-medium text-white/80 drop-shadow-sm hover:text-white">
        À propos
      </Link>
    </header>
  );
}
