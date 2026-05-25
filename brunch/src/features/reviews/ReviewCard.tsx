"use client";

import { useState } from "react";
import Image from "next/image";
import { Review } from "./types";
import { StarRow } from "./StarRow";
import { getAvatarPalette } from "./reviews.config";

// ── Avatar : photo si disponible, sinon initiales colorées ─
const Avatar = ({ name, imageUrl }: { name: string; imageUrl?: string | null }) => {
  const [imgError, setImgError] = useState(false);
  const palette  = getAvatarPalette(name);
  const initials = name.trim().split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  // Affiche la photo si une URL est fournie ET qu'elle n'a pas échoué au chargement
  if (imageUrl && !imgError) {
    return (
      <Image
        src={imageUrl}
        alt={name}
        width={48}
        height={48}
        unoptimized
        onError={() => setImgError(true)}
        className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm shrink-0"
      />
    );
  }

  // Fallback : initiales sur fond coloré déterministe
  return (
    <div
      className={`
        w-12 h-12 rounded-full shrink-0
        flex items-center justify-center
        text-[13px] font-bold font-['Petrov_Sans']
        border-2 border-white shadow-sm
        ${palette.bg} ${palette.text}
      `}
    >
      {initials}
    </div>
  );
};

// ── Carte témoignage ──────────────────────────────────────
interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  const date = new Date(review.created_at).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
  });

  return (
    <article className="relative font-sans bg-[#f3f4f6] rounded-[32px] p-8 text-[#111827] flex flex-col min-h-[280px]">

      {/* ── Guillemet + Étoiles ────────────────────────── */}
      <div className="flex flex-col gap-2 mb-4">
        <div className="text-[#cbd5e1]">
          <svg className="w-12 h-11 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v8h-10zm-11 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v8h-9z" />
          </svg>
        </div>
        <StarRow rating={review.rating} />
      </div>

      {/* ── Contenu texte ─────────────────────────────── */}
      <div className="mb-20 flex-grow">
        {review.title && (
          <h3 className="font-['Petrov_Sans'] font-bold text-[15px] text-gray-900 mb-1 uppercase tracking-wide">
            {review.title}
          </h3>
        )}
        <p className="text-[18px] font-medium leading-relaxed tracking-tight text-gray-800">
          {review.comment}
        </p>
      </div>

      {/* ── Auteur — bloc encastré en bas à gauche ────── */}
      <div className="absolute bottom-0 left-0 flex items-center gap-3 bg-white pt-4 pr-6 rounded-tr-[24px]">

        {/* Photo si dispo, sinon initiales */}
        <Avatar name={review.name} />

        <div>
          <h4 className="text-[14px] font-['Petrov_Sans'] font-bold text-gray-900 leading-tight">
            {review.name}
          </h4>
          <p className="text-[11px] text-gray-500 font-medium mt-0.5">
            {review.edition} · {date}
          </p>
        </div>

        {/* Coins arrondis inversés (illusion visuelle) */}
        <div className="absolute -top-4 left-0 w-4 h-4 bg-transparent rounded-bl-[16px] shadow-[0_16px_0_0_white] pointer-events-none" />
        <div className="absolute bottom-0 -right-4 w-4 h-4 bg-transparent rounded-bl-[16px] shadow-[0_16px_0_0_white] pointer-events-none" />
      </div>

    </article>
  );
};
