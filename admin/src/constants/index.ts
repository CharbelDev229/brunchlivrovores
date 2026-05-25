// ============================================================
// CONSTANTES GLOBALES - ADMIN
// ============================================================

// --- API ---
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'
).replace(/\/$/, '');

export const ENDPOINTS = {
  auth: {
    login: '/api/v1/auth/login',
  },
  admin: {
    dashboard:   '/api/v1/admin/dashboard',
    ticketTypes: '/api/v1/admin/ticket-types',
    orders:      '/api/v1/admin/orders',
    settings:    '/api/v1/admin/settings',
    siteContent: '/api/v1/admin/site-content',
    reviews:     '/api/v1/admin/reviews',
    contacts:    '/api/v1/admin/contacts',
  },
} as const;

// --- ROUTES DU FRONTEND (source de vérité unique) ---
export const ROUTES = {
  // Auth
  login: '/login',

  // App
  dashboard:   '/dashboard',
  tickets:     '/tickets',
  payments:    '/tickets/payments',
  scans:       '/scans',
  users:       '/users',
  transactions:'/transactions',
  settings:    '/settings',
  siteContent: '/site-content',
  reviews:     '/reviews',
  contactReviews: '/contact-reviews',
  profile:     '/profile',

  // Wildcard
  notFound: '/not-found',
} as const;

/** Routes publiques (non protégées par le middleware) */
export const PUBLIC_ROUTES: string[] = [ROUTES.login];

// --- CLÉS LOCAL STORAGE ---
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'soxami_admin_token',
} as const;

// --- MESSAGES STANDARDS ---
export const MESSAGES = {
  errors: {
    generic:      'Une erreur est survenue. Veuillez réessayer.',
    network:      'Impossible de contacter le serveur.',
    unauthorized: 'Session expirée. Veuillez vous reconnecter.',
  },
  success: {
    saved:   'Modifications enregistrées avec succès.',
    deleted: 'Élément supprimé avec succès.',
  },
} as const;
