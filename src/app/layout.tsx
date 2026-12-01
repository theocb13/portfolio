import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

// Polices auto-hébergées (sous-ensemble latin), préchargées par Next.js avec une police de secours ajustée.
const inter = localFont({ src: "../fonts/inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const anton = localFont({ src: "../fonts/anton.woff2", weight: "400", variable: "--font-anton", display: "swap" });
const serif = localFont({
  src: "../fonts/instrument-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-serif-italic",
  display: "swap",
});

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
  themeColor: "#0b1020",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${inter.variable} ${anton.variable} ${serif.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
