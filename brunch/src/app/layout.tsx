import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import { ReduxProvider } from "@/providers/ReduxProvider";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Brunch des Livrovores 2026 | Association SƆ́ XÁ MÌ",
  description:
    "3ème édition du Brunch des Livrovores — Dimanche 26 juillet 2026 à Cotonou. Un espace festif et convivial autour du livre : brunch, jeux, musique & littérature béninoise. Réservez votre place !",
  keywords: [
    "brunch des livrovores",
    "littérature béninoise",
    "livre Bénin",
    "événement culturel Cotonou",
    "SƆ́ XÁ MÌ",
    "lecture festive",
    "26 juillet 2026",
  ],
  openGraph: {
    title: "Le Brunch des Livrovores — 3ème Édition",
    description:
      "Un espace festif autour du livre — 26 juillet 2026 à Cotonou, Bénin",
    locale: "fr_FR",
    type: "website",
  },
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${playfair.variable} ${inter.variable} font-sans bg-brunch-cream text-brunch-dark antialiased`}
      >
        <ReduxProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ReduxProvider>
        
        {/* Kkiapay SDK — Chargé dès que possible */}
        <Script 
          src="https://cdn.kkiapay.me/k.js" 
          strategy="afterInteractive" 
        />
      </body>
    </html>
  );
}

