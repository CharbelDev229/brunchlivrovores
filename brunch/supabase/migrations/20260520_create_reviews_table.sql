-- Migration — Création de la table d'avis (reviews) avec modération
CREATE TABLE IF NOT EXISTS reviews (
  id          UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,
  email       VARCHAR(255) NOT NULL,
  rating      INTEGER      NOT NULL CHECK (rating >= 1 AND rating <= 5),
  edition     VARCHAR(100) NOT NULL, -- e.g. 'Édition 2024'
  title       VARCHAR(255),
  comment     TEXT         NOT NULL,
  is_approved BOOLEAN      NOT NULL DEFAULT FALSE, -- Par défaut, non approuvé (modération)
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Index de performance
CREATE INDEX IF NOT EXISTS idx_reviews_is_approved ON reviews(is_approved);
CREATE INDEX IF NOT EXISTS idx_reviews_edition ON reviews(edition);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON reviews(created_at DESC);

-- RLS (Row Level Security)
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

-- Autoriser la lecture publique uniquement des avis approuvés
CREATE POLICY "reviews_public_select_approved" ON reviews 
  FOR SELECT 
  USING (is_approved = TRUE);

-- Autoriser l'insertion publique de nouveaux avis (qui seront non approuvés par défaut)
CREATE POLICY "reviews_public_insert" ON reviews 
  FOR INSERT 
  WITH CHECK (is_approved = FALSE);
