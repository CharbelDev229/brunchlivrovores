// ============================================================
// Service de tickets — Client HTTP vers le backend API v1
// ============================================================

import type {
  CreateTicketPayload,
  CreateOrderResponse,
  RecoveredOrder,
  TicketType,
} from '@/types/billetterie';
import apiClient from './api.config';
import { ENDPOINTS } from '@/constants';

export const ticketService = {
  /**
   * POST /api/v1/tickets
   * Crée une commande après validation Kkiapay.
   */
  createOrder: (payload: CreateTicketPayload): Promise<CreateOrderResponse> => {
    return apiClient.post(ENDPOINTS.tickets.create, payload);
  },

  /**
   * POST /api/v1/tickets/recover
   * Récupère les commandes d'un acheteur via email ou référence de paiement.
   */
  recoverTickets: (search: string): Promise<RecoveredOrder[]> => {
    return apiClient.post(ENDPOINTS.tickets.recover, { search });
  },

  /**
   * GET /api/v1/ticket-types
   * Récupère les types de tickets actifs.
   */
  getTicketTypes: (): Promise<TicketType[]> => {
    return apiClient.get(ENDPOINTS.ticketTypes.list);
  },

  /**
   * POST /api/v1/tickets/scan
   * Valide un billet à l'entrée.
   */
  scanTicket: async (qrValue: string) => {
    try {
      const result: { status: string; code: string; ticket: { ticketNumber: string; holderName: string; ticketType: string } } = await apiClient.post(ENDPOINTS.tickets.scan, { qr_value: qrValue });
      return {
        ticketNumber: result.ticket.ticketNumber,
        participantName: result.ticket.holderName,
        ticketType: result.ticket.ticketType,
      };
    } catch (error: any) {
      if (error.code || (error.response && error.response.data && error.response.data.code)) {
        const code = error.code || error.response.data.code;
        const messages: Record<string, string> = {
          'INVALID_QR': 'Code QR non reconnu par le système.',
          'ALREADY_USED': 'Ce billet a déjà été scanné !',
          'CANCELLED': 'Ce billet a été annulé.',
        };
        throw new Error(messages[code] || 'Erreur de validation.');
      }
      throw error;
    }
  },

  /**
   * POST /api/v1/tickets/mark-downloaded
   * Marque un billet comme téléchargé en base de données.
   */
  markDownloaded: (ticketNumber: string): Promise<{ ticketNumber: string; downloadedAt: string; downloadedCnt: number; isFirstDownload: boolean }> => {
    return apiClient.post(ENDPOINTS.tickets.markDownloaded, { ticketNumber });
  },
};