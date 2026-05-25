// ============================================================
// TYPES ET VALIDEURS ZOD — AVIS (REVIEWS)
// ============================================================

import { z } from "zod";

/**
 * Schéma Zod pour la validation du formulaire de soumission d'avis
 */
export const reviewFormSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().email("Adresse email invalide"),
  rating: z.number().int().min(1, "Veuillez attribuer au moins 1 étoile").max(5),
  edition: z.string().min(1, "Veuillez sélectionner l'édition concernée"),
  title: z.string().max(100, "Le titre est trop long (maximum 100 caractères)").optional().or(z.literal("")),
  comment: z.string().min(10, "Votre avis doit contenir au moins 10 caractères"),
});

/**
 * Type TypeScript déduit pour le formulaire de soumission d'avis
 */
export type ReviewFormValues = z.infer<typeof reviewFormSchema>;

/**
 * Schéma Zod pour valider la structure des données d'un avis retourné par Supabase
 */
export const reviewSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string(),
  rating: z.number().int().min(1).max(5),
  edition: z.string(),
  title: z.string().nullable().optional(),
  comment: z.string(),
  is_approved: z.boolean(),
  created_at: z.string(),
});

/**
 * Type TypeScript déduit pour un avis complet en provenance de la base de données
 */
export type Review = z.infer<typeof reviewSchema>;
