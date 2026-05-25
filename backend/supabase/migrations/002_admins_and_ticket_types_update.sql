-- ============================================================
-- Migration 002 — Table admins + colonnes ticket_types
-- À exécuter dans Supabase SQL Editor
-- ============================================================

-- ── 1. Table des administrateurs ────────────────────────────
CREATE TABLE IF NOT EXISTS public.admins (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username     TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  name         TEXT NOT NULL,
  role         TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin', 'agent')),
  is_active    BOOLEAN NOT NULL DEFAULT true,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Index pour la recherche rapide par username
CREATE INDEX IF NOT EXISTS idx_admins_username ON public.admins (username);

-- RLS : table uniquement accessible via le service_role (backend NestJS)
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;

-- Aucun accès public — le backend utilise la clé service_role
CREATE POLICY "No public access" ON public.admins FOR ALL USING (false);

-- ── 2. Mise à jour de ticket_types ──────────────────────────
-- Ajouter updated_at si elle n'existe pas
ALTER TABLE public.ticket_types
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();

-- S'assurer que max_qty a une valeur par défaut
ALTER TABLE public.ticket_types
  ALTER COLUMN max_qty SET DEFAULT 0;

-- ── 3. Compte admin initial ──────────────────────────────────
-- IMPORTANT : Remplacez le hash par le vrai hash bcrypt de votre mot de passe.
-- Générez-le avec : node -e "require('bcrypt').hash('VotreMotDePasse',10).then(console.log)"
-- Le hash ci-dessous correspond au mot de passe : admin2025
INSERT INTO public.admins (username, password_hash, name, role)
VALUES (
  'admin',
  '$2b$10$K7NMuLAMJFn3TFD8qNz.BuhGHoY8j4LGxhBUY0AZqhESOzQ4mAWTG',
  'Administrateur',
  'admin'
)
ON CONFLICT (username) DO NOTHING;

-- ── 4. Trigger updated_at automatique sur admins ────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_admins_updated_at ON public.admins;
CREATE TRIGGER set_admins_updated_at
  BEFORE UPDATE ON public.admins
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS set_ticket_types_updated_at ON public.ticket_types;
CREATE TRIGGER set_ticket_types_updated_at
  BEFORE UPDATE ON public.ticket_types
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
