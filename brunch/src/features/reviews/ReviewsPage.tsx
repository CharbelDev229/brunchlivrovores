"use client";

import React, { useState, useMemo } from "react";
import { Toaster } from "react-hot-toast";
import { Star, Plus } from "lucide-react";
import { useReviews } from "./useReviews";
import { ReviewModal } from "./ReviewModal";
import { ReviewCard } from "./ReviewCard";
import { ReviewsFilters } from "./ReviewsFilters";
import { ReviewsCTA } from "./ReviewsCTA";
import type { Review } from "./types";

// ── Logique de filtrage + tri ─────────────────────────────
const applyFilters = (
  reviews: Review[],
  edition: string,
  rating: string,
  sort: "newest" | "highest"
): Review[] => {
  let r = [...reviews];
  if (edition !== "all") r = r.filter((x) => x.edition === edition);
  if (rating === "3-or-less") r = r.filter((x) => x.rating <= 3);
  else if (rating !== "all") r = r.filter((x) => x.rating === parseInt(rating, 10));
  return sort === "newest"
    ? r.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    : r.sort((a, b) => b.rating - a.rating || new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
};

// ── Page principale ───────────────────────────────────────
export const ReviewsPage = () => {
  const { reviews, isLoading, isSubmitting, submitReview } = useReviews();
  const [isModalOpen,      setIsModalOpen]      = useState(false);
  const [selectedEdition,  setSelectedEdition]  = useState("all");
  const [selectedRating,   setSelectedRating]   = useState("all");
  const [sortBy,           setSortBy]           = useState<"newest" | "highest">("newest");

  const filtered = useMemo(
    () => applyFilters(reviews, selectedEdition, selectedRating, sortBy),
    [reviews, selectedEdition, selectedRating, sortBy]
  );

  return (
    <div className="min-h-screen bg-brunch-cream font-sans antialiased">
      <Toaster position="top-center" toastOptions={{ style: { fontSize: "13px", borderRadius: "8px" } }} />

      {/* ── Header ───────────────────────────────────────── */}
      <header className="pt-36 pb-16 px-6 md:px-12 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h1 className="font-['Petrov_Sans'] font-bold text-[48px] md:text-[68px] text-brunch-dark leading-[1.0] uppercase">
            Ce qu&rsquo;ils en <span className="text-brunch-green">pensent</span> 
          </h1>
          <p className="text-[15px] text-brunch-muted leading-relaxed max-w-lg mx-auto">
            Des lecteurs et passionnés ont vécu l&rsquo;expérience du Brunch des Livrovores.
            Voici leurs retours authentiques.
          </p>
        </div>
      </header>

      {/* ── Filtres ──────────────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-12 mb-10">
        <ReviewsFilters
          selectedEdition={selectedEdition}
          selectedRating={selectedRating}
          sortBy={sortBy}
          count={filtered.length}
          onEditionChange={setSelectedEdition}
          onRatingChange={setSelectedRating}
          onSortChange={setSortBy}
        />
      </section>

      {/* ── Grille des avis ──────────────────────────────── */}
      <section className="max-w-[1100px] mx-auto px-6 md:px-12">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <div className="w-5 h-5 border-2 border-brunch-green border-t-transparent rounded-full animate-spin" />
            <p className="text-[13px] text-brunch-muted">Chargement des avis…</p>
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center gap-5">
            <div className="w-12 h-12 rounded-full bg-brunch-warm flex items-center justify-center">
              <Star className="w-5 h-5 text-brunch-muted" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif font-bold text-xl text-brunch-dark">Aucun avis</h3>
              <p className="text-[13px] text-brunch-muted max-w-xs mx-auto leading-relaxed">
                Aucun avis ne correspond à votre sélection. Essayez d&rsquo;autres filtres.
              </p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 bg-brunch-green hover:bg-brunch-greenDark text-white text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
            >
              <Plus className="w-4 h-4" />
              Déposer un avis
            </button>
          </div>
        )}
      </section>

      {/* ── CTA — Invitation à laisser un avis ──────────── */}
      <ReviewsCTA onOpen={() => setIsModalOpen(true)} />

      <ReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={submitReview}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
