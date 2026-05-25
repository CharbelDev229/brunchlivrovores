// ============================================================
// CONSTANTES GLOBALES - BRUNCH
// ============================================================

// --- API ---
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export const ENDPOINTS = {
  auth: {
    login: '/api/v1/auth/login',
  },
  tickets: {
    create: '/api/v1/tickets',
    recover: '/api/v1/tickets/recover',
    scan: '/api/v1/tickets/scan',
    markDownloaded: '/api/v1/tickets/mark-downloaded',
    settings: '/api/v1/tickets/settings',
    content: '/api/v1/tickets/content',
  },
  ticketTypes: {
    list: '/api/v1/ticket-types',
  },
  admin: {
    dashboard: '/api/v1/admin/dashboard',
    ticketTypes: '/api/v1/admin/ticket-types',
  },
  partners: {
    list: '/api/v1/partners',
  }
};

// --- CONFIGURATION KKIAPAY ---
export const KKIAPAY_CONFIG = {
  PUBLIC_KEY: process.env.NEXT_PUBLIC_KKIAPAY_PUBLIC_KEY || '',
  IS_SANDBOX: process.env.NEXT_PUBLIC_KKIAPAY_SANDBOX === 'true',
};

// --- ROUTES DU FRONTEND ---
export const ROUTES = {
  home: '/',
  billetterie: '/billetterie',
  monBillet: '/mon-billet',
  paymentSuccess: '/payment/success',
  // etc
};

// --- CLÉS LOCAL STORAGE ---
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'soxami_admin_token',
  TICKET_DATA: 'soxami_ticket_draft',
  PARTICIPANT_DATA: 'participantData',
  SELECTED_TICKET_TYPE: 'selectedTicketType',
  QUANTITY: 'quantity',
  CACHE_TICKETS_PREFIX: 'soxami_tickets_',
  MON_BILLET_RECOVER: 'soxami_mon_billet',
};

// --- SUPABASE ---
export const SUPABASE_CONFIG = {
  URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
};

// --- MESSAGES STANDARDS ---
export const MESSAGES = {
  errors: {
    generic: "Une erreur est survenue. Veuillez réessayer.",
    network: "Impossible de contacter le serveur.",
    unauthorized: "Session expirée. Veuillez vous reconnecter.",
  },
  success: {
    saved: "Modifications enregistrées avec succès.",
  }
};
