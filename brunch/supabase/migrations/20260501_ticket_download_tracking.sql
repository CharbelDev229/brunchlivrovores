-- Migration : Ajout du suivi de téléchargement des billets
-- À exécuter dans la console SQL Supabase

ALTER TABLE tickets
  ADD COLUMN IF NOT EXISTS downloaded_at  TIMESTAMP,
  ADD COLUMN IF NOT EXISTS downloaded_cnt INTEGER NOT NULL DEFAULT 0;

-- Index pour les requêtes admin
CREATE INDEX IF NOT EXISTS idx_tickets_downloaded_at ON tickets(downloaded_at);
