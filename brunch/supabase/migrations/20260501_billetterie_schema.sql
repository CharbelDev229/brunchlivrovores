-- ============================================================
-- Migration Supabase — Système de billetterie Brunch Soxami
-- Version: 1.0 | Créé: 2025
-- Compatible: PostgreSQL 13+ / Supabase
-- ============================================================

-- Extension UUID (nécessaire pour uuid_generate_v4())
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─────────────────────────────────────────────────────────────
-- 1. TABLE ticket_types — Types de tickets disponibles
-- Gérés depuis le panel admin sans toucher au code frontend
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ticket_types (
  id          VARCHAR(50)  PRIMARY KEY,                    -- 'classique' | 'duo' | 'soutien'
  name        VARCHAR(100) NOT NULL,                       -- 'Ticket Classique'
  price       INTEGER      NOT NULL CHECK (price > 0),     -- Prix en FCFA
  description TEXT,                                        -- Avantages inclus
  theme       VARCHAR(30),                                 -- Couleur CSS: 'green' | 'gold' | 'bordeaux'
  max_qty     INTEGER      DEFAULT 1,                      -- Max billets par commande
  is_active   BOOLEAN      NOT NULL DEFAULT true,          -- false = masqué en frontend (sold out)
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 2. TABLE participants — Informations des acheteurs
-- UNIQUE(email) évite la duplication si le même client achète plusieurs fois
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS participants (
  id          UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  first_name  VARCHAR(100) NOT NULL,
  last_name   VARCHAR(100) NOT NULL,
  email       VARCHAR(255) NOT NULL UNIQUE,                -- Clé de récupération des billets
  phone       VARCHAR(20),                                 -- Format international recommandé
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 3. TABLE orders — Commandes (transactions financières)
-- UNIQUE(payment_ref) garantit l'idempotence Kkiapay
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS orders (
  id             UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  participant_id UUID         NOT NULL REFERENCES participants(id),
  ticket_type_id VARCHAR(50)  NOT NULL REFERENCES ticket_types(id),
  payment_ref    VARCHAR(255) UNIQUE,                      -- Transaction ID Kkiapay — UNIQUE critique
  total_amount   INTEGER      NOT NULL CHECK (total_amount > 0),  -- Montant total en FCFA
  quantity       INTEGER      NOT NULL CHECK (quantity > 0),       -- Nb de billets générés
  status         VARCHAR(20)  NOT NULL DEFAULT 'pending'
                 CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  created_at     TIMESTAMP    NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 4. TABLE tickets — Billets individuels avec QR Code
-- Si quantity = 3 → 3 lignes, chacune avec son propre qr_value unique
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tickets (
  id             UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id       UUID         NOT NULL REFERENCES orders(id),
  ticket_type_id VARCHAR(50)  NOT NULL REFERENCES ticket_types(id),
  ticket_number  VARCHAR(20)  NOT NULL UNIQUE,             -- TKT-00001 (lisible sur le billet)
  ticket_index   INTEGER      NOT NULL,                    -- Position dans la commande: 1, 2, 3...
  qr_value       VARCHAR(512) NOT NULL UNIQUE,             -- HMAC-SHA256 — jamais l'UUID direct
  status         VARCHAR(20)  NOT NULL DEFAULT 'valid'
                 CHECK (status IN ('valid', 'used', 'cancelled')),
  scanned_at     TIMESTAMP,                                -- Horodatage du scan à l'entrée
  scanned_by     UUID,                                     -- ID de l'agent — audit trail
  created_at     TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- ─────────────────────────────────────────────────────────────
-- 5. TABLE partners — Demandes de partenariat
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS partners (
  id          UUID         PRIMARY KEY DEFAULT uuid_generate_v4(),
  company_name VARCHAR(255) NOT NULL,
  contact_name VARCHAR(255) NOT NULL,
  email       VARCHAR(255) NOT NULL,
  phone       VARCHAR(20),
  pack_name   VARCHAR(100),
  message     TEXT,
  status      VARCHAR(20)  NOT NULL DEFAULT 'pending'
              CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Index pour les recherches admin
CREATE INDEX IF NOT EXISTS idx_partners_email ON partners(email);
CREATE INDEX IF NOT EXISTS idx_partners_status ON partners(status);

-- RLS pour partners
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
-- Seule l'insertion publique est permise (formulaire de contact)
CREATE POLICY "partners_public_insert" ON partners FOR INSERT WITH CHECK (true);

-- ─────────────────────────────────────────────────────────────
-- INDEX — Accélèrent les recherches critiques en temps réel
-- ─────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_tickets_qr_value    ON tickets(qr_value);
CREATE INDEX IF NOT EXISTS idx_tickets_order_id    ON tickets(order_id);
CREATE INDEX IF NOT EXISTS idx_orders_participant  ON orders(participant_id);
CREATE INDEX IF NOT EXISTS idx_orders_payment_ref  ON orders(payment_ref);
CREATE INDEX IF NOT EXISTS idx_participants_email  ON participants(email);

-- ─────────────────────────────────────────────────────────────
-- TRIGGER — updated_at automatique sur participants et orders
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER participants_updated_at
  BEFORE UPDATE ON participants
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ─────────────────────────────────────────────────────────────
-- DONNÉES INITIALES — Types de tickets du Brunch Soxami
-- ─────────────────────────────────────────────────────────────
INSERT INTO ticket_types (id, name, price, description, theme, max_qty, is_active)
VALUES
  (
    'classique',
    'Ticket Classique',
    10000,
    'Brunch gourmand de mets locaux • Un livre d''un auteur béninois offert • Accès aux panels de réflexion • Performances artistiques • Animations culturelles et surprises',
    'green',
    5,
    true
  ),
  (
    'duo',
    'Pack Duo',
    18000,
    '2 Brunchs gourmands complets • 2 Livres d''auteurs béninois offerts • Accès aux panels de réflexion • Meilleur tarif couples/amis • Performances artistiques',
    'gold',
    1,
    true
  ),
  (
    'soutien',
    'Ticket Soutien',
    25000,
    'Brunch complet & Livre offert • Mentions spéciales • Soutien aux actions sociales • Cadeau surprise de l''organisation • Animations culturelles et surprises',
    'bordeaux',
    3,
    true
  )
ON CONFLICT (id) DO NOTHING;

-- ─────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS) — Configuration Supabase
-- Le backend utilise service_role_key → contourne le RLS
-- Le frontend anon_key → accès strictement limité
-- ─────────────────────────────────────────────────────────────

-- ticket_types : lecture publique autorisée (frontend affiche les types)
ALTER TABLE ticket_types ENABLE ROW LEVEL SECURITY;
CREATE POLICY "ticket_types_public_read"
  ON ticket_types FOR SELECT USING (true);

-- participants : accès uniquement via service_role (backend)
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;

-- orders : accès uniquement via service_role (backend)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- tickets : accès uniquement via service_role (backend)
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
