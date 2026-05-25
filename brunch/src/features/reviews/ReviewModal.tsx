"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Star, Send, Loader2 } from "lucide-react";
import { reviewFormSchema, ReviewFormValues } from "./types";
import { MODAL_BG_SVG } from "./review-modal-assets";

// ── Labels contextuels selon la note ──────────────────────
const RATING_LABELS: Record<number, string> = {
  1: "Décevant",
  2: "Passable",
  3: "Correct",
  4: "Très bien",
  5: "Excellent !",
};

// ── Classes partagées des inputs ──────────────────────────
const inputCls = [
  "w-full px-4 py-3 rounded-xl text-[13px] font-['Montserrat']",
  "bg-white/60 border border-gray-200 text-brunch-dark",
  "placeholder-gray-400 focus:outline-none",
  "focus:border-brunch-green focus:bg-white",
  "transition-all duration-200",
].join(" ");

const selectCls = inputCls + " appearance-none cursor-pointer";

// ── Bouton fermer — cercle sombre + X blanc animé ─────────
const CloseButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Fermer"
    className="group w-8 h-8 rounded-full bg-brunch-dark hover:bg-brunch-dark/80
               flex items-center justify-center shrink-0 transition-colors duration-200"
  >
    <svg
      className="w-4 h-4 transition-transform duration-300 group-hover:rotate-90"
      viewBox="0 0 24 24" fill="none"
      stroke="white" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
    >
      <path d="M18 6L6 18" /><path d="M6 6L18 18" />
    </svg>
  </button>
);

// ── Champ labelisé ────────────────────────────────────────
const Field = ({
  label, optional, error, children,
}: {
  label: string; optional?: boolean; error?: string; children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="flex items-center gap-1.5 text-[11px] font-['Petrov_Sans'] font-bold uppercase tracking-widest text-brunch-dark">
      {label}
      {optional && (
        <span className="text-[10px] font-['Montserrat'] font-normal normal-case tracking-normal text-brunch-muted">
          (optionnel)
        </span>
      )}
    </label>
    {children}
    {error && <p className="text-[11px] font-['Montserrat'] text-red-500 font-medium">{error}</p>}
  </div>
);

// ── Props ─────────────────────────────────────────────────
interface ReviewModalProps {
  isOpen:       boolean;
  onClose:      () => void;
  onSubmit:     (values: ReviewFormValues) => Promise<boolean>;
  isSubmitting: boolean;
}

// ── Composant ─────────────────────────────────────────────
export const ReviewModal = ({ isOpen, onClose, onSubmit, isSubmitting }: ReviewModalProps) => {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const {
    register, handleSubmit, setValue, watch, reset,
    formState: { errors },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: { name: "", email: "", rating: 5, edition: "Édition 2024", title: "", comment: "" },
  });

  const activeRating = hoveredRating ?? watch("rating");

  // ── 1. Verrouillage du scroll de fond ─────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // ── 2. Fermeture via Échap ─────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape" && isOpen) onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // ── 3. Reset à la fermeture ────────────────────────────
  useEffect(() => { if (!isOpen) reset(); }, [isOpen, reset]);

  if (!isOpen) return null;

  const onFormSubmit = async (values: ReviewFormValues) => {
    const ok = await onSubmit(values);
    if (ok) onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">

      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 animate-fade-in" onClick={onClose} />

      {/* ── Carte modale ──────────────────────────────── */}
      <div
        className="relative w-full max-w-2xl rounded-xl shadow-card-hover z-10
                   flex flex-col max-h-[90vh] overflow-hidden animate-slide-up"
        style={{
          background: "#fff",
          backgroundImage: "radial-gradient(#d1d5db 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        {/* Texture SVG décorative */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden"
          dangerouslySetInnerHTML={{ __html: MODAL_BG_SVG }}
          aria-hidden="true"
        />

        {/* Contenu — z-index au-dessus du SVG */}
        <div className="relative z-10 flex flex-col min-h-0 flex-1">

          {/* ── En-tête (toujours visible, ne scroll pas) ── */}
          <div className="flex items-center justify-between px-8 py-6 shrink-0">
            <div>
              <h2 className="font-['Petrov_Sans'] font-bold text-2xl uppercase tracking-tight text-brunch-green leading-none">
                Laisser un avis
              </h2>
              <p className="font-['Montserrat'] text-[12px] text-brunch-muted mt-1">
                Partagez votre expérience avec la communauté
              </p>
            </div>
            <CloseButton onClick={onClose} />
          </div>

          {/* ── Corps scrollable (champs uniquement) ────── */}
          <div
            className="flex-1 overflow-y-auto px-8 min-h-0"
            style={{ scrollbarWidth: "none" }}
          >
            <form
              id="review-form"
              onSubmit={handleSubmit(onFormSubmit)}
              className="flex flex-col gap-5 pb-2"
            >

              {/* Sélection de la note */}
              <div className="flex flex-col items-center gap-2 py-5 bg-white/50 rounded-2xl border border-white/80">
                <span className="font-['Petrov_Sans'] text-[11px] font-bold uppercase tracking-widest text-brunch-muted">
                  Votre note
                </span>
                <div className="flex items-center gap-2" onMouseLeave={() => setHoveredRating(null)}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setValue("rating", star, { shouldValidate: true })}
                      onMouseEnter={() => setHoveredRating(star)}
                      aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
                      className="p-1 transition-transform duration-150 hover:scale-110 focus:outline-none"
                    >
                      <Star className={`w-9 h-9 transition-all duration-150 ${
                        star <= activeRating
                          ? "fill-brunch-yellow text-brunch-yellow"
                          : "fill-gray-200 text-gray-200"
                      }`} />
                    </button>
                  ))}
                </div>
                <span className="font-['Petrov_Sans'] text-[13px] font-semibold text-brunch-dark h-5">
                  {RATING_LABELS[activeRating] ?? ""}
                </span>
                {errors.rating && (
                  <p className="font-['Montserrat'] text-[11px] text-red-500">{errors.rating.message}</p>
                )}
              </div>

              {/* Nom + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Nom" error={errors.name?.message}>
                  <input type="text" placeholder="Votre prénom ou pseudo" className={inputCls} {...register("name")} />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <input type="email" placeholder="votre@email.com" className={inputCls} {...register("email")} />
                </Field>
              </div>

              {/* Édition + Titre */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Édition" error={errors.edition?.message}>
                  <div className="relative">
                    <select className={selectCls} {...register("edition")}>
                      <option value="Édition 2024">Édition 2024</option>
                      <option value="Édition 2023">Édition 2023</option>
                      <option value="Général">Général / Autre</option>
                    </select>
                    <svg className="w-3.5 h-3.5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </Field>
                <Field label="Titre" optional error={errors.title?.message}>
                  <input type="text" placeholder="Ex : Une matinée inoubliable" className={inputCls} {...register("title")} />
                </Field>
              </div>

              {/* Commentaire */}
              <Field label="Votre avis" error={errors.comment?.message}>
                <textarea
                  rows={4}
                  placeholder="Partagez ce qui vous a marqué : l'ambiance, les auteurs, la cuisine…"
                  className={`${inputCls} resize-none`}
                  {...register("comment")}
                />
              </Field>

            </form>
          </div>

          {/* ── Pied fixe — toujours visible, jamais scrollé ── */}
          <div className="shrink-0 px-8 py-5 border-t border-gray-200/80 bg-white/70 backdrop-blur-sm flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl border border-gray-200
                         font-['Petrov_Sans'] font-bold text-[12px] uppercase tracking-wider
                         text-brunch-muted hover:text-brunch-dark hover:border-brunch-dark
                         disabled:opacity-40 transition-all duration-200"
            >
              Annuler
            </button>
            <button
              type="submit"
              form="review-form"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-xl
                         bg-brunch-green hover:bg-brunch-greenDark text-white
                         font-['Petrov_Sans'] font-bold text-[12px] uppercase tracking-wider
                         disabled:opacity-60 transition-all duration-200
                         shadow-green-glow hover:shadow-none"
            >
              {isSubmitting
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Envoi…</>
                : <><Send className="w-4 h-4" /> Soumettre</>
              }
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
