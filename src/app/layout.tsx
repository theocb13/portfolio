import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/bricolage-grotesque";
import "./globals.css";
import { site } from "@/lib/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: `${site.brand} — Création de sites web pour commerces et artisans à Toulon`,
  description:
    "Développeur web freelance à Toulon : sites vitrines rapides et sur mesure pour commerces, artisans et indépendants. Réservation et commande en ligne, prix fixes dès 490 €.",
  openGraph: {
    title: `${site.brand} — Sites web pour commerces et artisans`,
    description: "Des sites rapides, beaux et simples à gérer, livrés en 2 à 3 semaines. Prix fixes dès 490 €.",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f4f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="antialiased">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
