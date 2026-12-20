import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";

const defaultTitle = "Gosee — Découvrir le Bénin";
const defaultDescription =
  "Découvrez les lieux, activités et hôtels incontournables du Bénin, avec localisation et itinéraire.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Gosee",
  },
  description: defaultDescription,
  openGraph: {
    siteName: "Gosee",
    locale: "fr_FR",
    type: "website",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  // Propriété Google Search Console (validation par balise HTML).
  verification: {
    google: "9ovSn9-mSqhwrI1QaOfX2wbGGZrkllyrAhXOozsKQsc",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="[color-scheme:dark]">
      <body className="bg-neutral-950 text-white antialiased">
        {children}
        <footer className="border-t border-white/10 bg-neutral-950">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-sm text-white/60">
            <p>© {new Date().getFullYear()} Gosee</p>
            <Link href="/a-propos" className="font-medium text-white/70 hover:text-white">
              À propos de Gosee
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
