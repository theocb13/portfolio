import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

// Polices auto-hébergées (sous-ensemble latin), préchargées par Next.js avec une police de secours ajustée.
const inter = localFont({ src: "../fonts/inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const bricolage = localFont({
  src: "../fonts/bricolage.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
});

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: `${site.brand} — Création de sites web pour commerces et artisans à Marseille`,
  description:
    "Développeur web freelance à Marseille : sites vitrines rapides et sur mesure pour commerces, artisans et indépendants. Réservation et commande en ligne, prix fixes dès 490 €.",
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
    <html lang="fr" className={`${inter.variable} ${bricolage.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
