// ============================================================
// PAGE APPS ROUTER — PORTAIL D'AVIS CLIENTS (/avis)
// ============================================================

import React, { Suspense } from "react";
import { Metadata } from "next";
import { ReviewsPage } from "@/features/reviews/ReviewsPage";

/**
 * Métadonnées SEO pour la page d'avis
 */
export const metadata: Metadata = {
  title: "Avis & Témoignages | Le Brunch des Livrovores 2026",
  description: "Découvrez les retours de nos participants sur le Brunch des Livrovores et laissez votre propre avis sur cette expérience littéraire unique.",
};

/**
 * Page Server Component chargeant la page d'avis avec un loader premium en suspense
 */
const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-brunch-cream">
          <div className="animate-pulse text-brunch-green font-['Petrov_Sans'] text-2xl uppercase tracking-wider">
            Chargement des avis...
          </div>
        </div>
      }
    >
      <ReviewsPage />
    </Suspense>
  );
};

export default Page;
