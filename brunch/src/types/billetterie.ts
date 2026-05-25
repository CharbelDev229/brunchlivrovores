// ============================================================
// Types partagés pour la billetterie — Alignés sur l'API v1
// ============================================================

// ─── Payload envoyé au backend POST /api/v1/tickets ──────────
export interface CreateTicketPayload {
  transactionId: string;
  ticketTypeId: string;
  quantity: number;
  participant: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
}

// ─── Réponse d'un ticket individuel ──────────────────────────
export interface TicketResponse {
  ticketNumber: string;
  ticketIndex: number;
  ticketType: string;
  status: 'valid' | 'used' | 'cancelled';
  qrValue: string;
  downloadedAt?: string | null;  // Date du premier téléchargement
  downloadedCnt?: number;        // Nombre total de téléchargements
}

// ─── Réponse complète POST /tickets ──────────────────────────
export interface CreateOrderResponse {
  orderId: string;
  tickets: TicketResponse[];
}

// ─── Commande récupérée via POST /tickets/recover ────────────
export interface RecoveredOrder {
  id: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  total_amount: number;
  quantity: number;
  created_at: string;
  payment_ref: string | null;
  participants: {
    first_name: string;
    last_name: string;
    email: string;
  };
  ticket_types: {
    name: string;
    theme: string;
  };
  tickets: Array<{
    ticket_number: string;
    ticket_index: number;
    qr_value: string;
    status: string;
    scanned_at: string | null;
    downloaded_at: string | null;  // Suivi du téléchargement
    downloaded_cnt: number;        // Compteur de téléchargements
  }>;
}

// ─── Type de ticket depuis GET /ticket-types ─────────────────
export type TicketTheme = 'green' | 'gold' | 'bordeaux';

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string | null;
  theme: TicketTheme | null;
  max_qty: number;
  sold_qty: number;        // Calculé côté backend (somme des commandes payées)
  available_qty: number;   // max_qty - sold_qty
  is_sold_out: boolean;    // available_qty === 0
  is_active: boolean;
}

// ─── Kkiapay ─────────────────────────────────────────────────
export interface KkiapaySuccessResponse {
  transactionId: string;
  amount?: number;
}

export interface KkiapayOptions {
  amount: number;
  position?: 'center' | 'right' | 'left';
  theme?: string;
  sandbox?: boolean;
  key: string;
  data?: string;
  phone?: string;
  name?: string;
  email?: string;
}

declare global {
  interface Window {
    openKkiapayWidget: (options: KkiapayOptions) => void;
    addSuccessListener: (callback: (response: KkiapaySuccessResponse) => void) => void;
    addFailedListener: (callback: (response: unknown) => void) => void;
    addClosedListener: (callback: () => void) => void;
    removeKkiapayListener: (event: string, callback: unknown) => void;
  }
}

// ─── Legacy (conservé pour compatibilité) ────────────────────
/** @deprecated Utiliser CreateOrderResponse à la place */
export interface TicketRecord {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  ticket_type: string;
  quantity: number;
  amount: number;
  status: 'valid' | 'cancelled' | 'used';
  payment_ref?: string;
  created_at: string;
}

/** @deprecated Utiliser CreateTicketPayload à la place */
export interface TicketInsertPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  ticketType: string;
  quantity: number;
  amount: number;
  paymentRef?: string;
}
