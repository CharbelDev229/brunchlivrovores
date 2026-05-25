-- ============================================================
-- Migration 003 — Table settings & site_contents
-- Configuration globale de l'application & contenus dynamiques
-- ============================================================

CREATE TABLE IF NOT EXISTS public.settings (
  id                INTEGER PRIMARY KEY DEFAULT 1,
  app_name          TEXT DEFAULT 'SƆ́ XÁ MÌ',
  event_title       TEXT DEFAULT 'Soxami Brunch',
  contact_email     TEXT,
  contact_phone     TEXT,
  maintenance_mode  BOOLEAN DEFAULT false,
  kkiapay_public_key TEXT,
  kkiapay_private_key TEXT,
  kkiapay_secret_key  TEXT,
  kkiapay_is_sandbox  BOOLEAN DEFAULT true,
  updated_at        TIMESTAMPTZ DEFAULT now(),
  CONSTRAINT one_row_only CHECK (id = 1)
);

CREATE TABLE IF NOT EXISTS public.site_contents (
  key         TEXT PRIMARY KEY,
  content     JSONB NOT NULL,
  updated_at  TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON public.settings FOR SELECT USING (true);

ALTER TABLE public.site_contents ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON public.site_contents FOR SELECT USING (true);

-- Insertion initiale des paramètres
INSERT INTO public.settings (id, app_name, event_title)
VALUES (1, 'SƆ́ XÁ MÌ', 'Soxami Brunch')
ON CONFLICT (id) DO NOTHING;

-- Insertion initiale des contenus de la Home
INSERT INTO public.site_contents (key, content)
VALUES 
('hero', '{
  "title": "Écrire l''avenir",
  "description": "Osez une expérience culturelle où la littérature devient le levier de votre autonomisation et du changement social. Un rendez-vous unique entre réflexion intellectuelle, gastronomie locale et convivialité",
  "edition": "3ème",
  "cta_primary": "Réserver",
  "cta_secondary": "Nous contacter",
  "image_url": null
}'),
('thematic', '{
  "title": "Notre Champ de Réflexion",
  "subtitle": "Écrire l’avenir : Santé sexuelle et reproductive, égalité des genres et autonomisation des jeunes",
  "items": [
    {"title": "Santé", "desc": "Briser les tabous sur la santé reproductive pour une jeunesse informée et responsable."},
    {"title": "Éducation", "desc": "Promouvoir une société inclusive où chaque voix littéraire et citoyenne compte."},
    {"title": "Leadership", "desc": "L''autonomisation par la connaissance : le livre comme levier de réussite économique."}
  ]
}'),
('concept', '{
  "title": "Plus qu''une simple rencontre littéraire",
  "p1": "Le Brunch des Livrovores est un événement culturel, festif et accessible à tous, qu''on soit passionné de lecture ou non. Il vise à créer un cadre détendu, chaleureux et divertissant autour du livre.",
  "p2": "Notre particularité ? Chaque participant repart avec au moins un livre d''un auteur béninois, offert par l''organisation. Une façon de semer la lecture dans les cœurs, tout en valorisant la richesse littéraire locale.",
  "items": ["Brunch gourmand de mets locaux", "Jeux interactifs et cadeaux", "Performances artistiques (humour, musique, slam)"],
  "stats": {"value": "+200", "label": "Livres offerts"}
}')
ON CONFLICT (key) DO NOTHING;
