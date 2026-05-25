// ── Constantes & helpers partagés — module Reviews ────────

export const AVATAR_PALETTE = [
  { bg: "bg-emerald-50", text: "text-emerald-700" },
  { bg: "bg-amber-50",   text: "text-amber-700"   },
  { bg: "bg-rose-50",    text: "text-rose-700"    },
  { bg: "bg-violet-50",  text: "text-violet-700"  },
  { bg: "bg-sky-50",     text: "text-sky-700"     },
] as const;

export const EDITION_FILTERS = [
  { label: "Tous",         value: "all"          },
  { label: "Édition 2024", value: "Édition 2024" },
  { label: "Édition 2023", value: "Édition 2023" },
  { label: "Général",      value: "Général"      },
] as const;

export const RATING_OPTIONS = [
  { label: "Toutes les notes", value: "all"       },
  { label: "5 étoiles",        value: "5"         },
  { label: "4 étoiles",        value: "4"         },
  { label: "3 étoiles ou −",   value: "3-or-less" },
] as const;

/** Retourne la palette d'avatar déterministe selon la 1ère lettre du nom */
export const getAvatarPalette = (name: string) =>
  AVATAR_PALETTE[(name.charCodeAt(0) || 0) % AVATAR_PALETTE.length];
