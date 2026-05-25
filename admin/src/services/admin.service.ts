import type { TicketType }            from '@/types/billetterie';
import type { Review, ContactStatus } from '@/types/api.types';
import apiClient from './api.config';
import { ENDPOINTS } from '@/constants';

export interface DashboardStats {
  summary: {
    totalOrders: number;
    totalTickets: number;
    totalRevenue: number;
    ticketsSold: number;
    ticketsUsed: number;
    ticketsCancelled: number;
    scanRate: number;
  };
  ordersByStatus: Record<string, number>;
  ticketsByStatus: Record<string, number>;
  salesByType: Record<string, { quantity: number; revenue: number }>;
  generatedAt: string;
}

export interface LoginResponse {
  accessToken: string;
  agent: { name: string; role: 'agent' | 'admin' };
}

export const adminService = {
  login: (agentId: string, password: string): Promise<LoginResponse> => {
    return apiClient.post(ENDPOINTS.auth.login, { agentId, password });
  },

  getDashboard: (): Promise<DashboardStats> => {
    return apiClient.get(ENDPOINTS.admin.dashboard);
  },

  getTicketTypes: (): Promise<TicketType[]> => {
    return apiClient.get(ENDPOINTS.admin.ticketTypes);
  },

  createTicketType: (payload: any): Promise<TicketType> => {
    return apiClient.post(ENDPOINTS.admin.ticketTypes, payload);
  },

  updateTicketType: (id: string, payload: any): Promise<TicketType> => {
    return apiClient.patch(`${ENDPOINTS.admin.ticketTypes}/${id}`, payload);
  },

  deleteTicketType: (id: string): Promise<{ success: true }> => {
    return apiClient.delete(`${ENDPOINTS.admin.ticketTypes}/${id}`);
  },

  getOrders: (filters?: { search?: string, ticketTypeId?: string }): Promise<any[]> => {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.ticketTypeId) params.append('ticketTypeId', filters.ticketTypeId);
    
    const queryString = params.toString() ? `?${params.toString()}` : '';
    return apiClient.get(`${ENDPOINTS.admin.orders}${queryString}`);
  },

  getSettings: (): Promise<any> => {
    return apiClient.get(ENDPOINTS.admin.settings);
  },

  updateSettings: (payload: any): Promise<any> => {
    return apiClient.patch(ENDPOINTS.admin.settings, payload);
  },

  getAllSiteContent: (): Promise<any[]> => {
    return apiClient.get(ENDPOINTS.admin.siteContent);
  },

  updateSiteContent: (key: string, content: any): Promise<any> => {
    return apiClient.patch(`${ENDPOINTS.admin.siteContent}/${key}`, content);
  },

  getScanners: (): Promise<any[]> => {
    return apiClient.get('/api/v1/auth/admins');
  },

  createScanner: (payload: any): Promise<any> => {
    return apiClient.post('/api/v1/auth/register', payload);
  },

  toggleScannerStatus: (id: string, is_active: boolean): Promise<any> => {
    return apiClient.patch(`/api/v1/auth/admins/${id}/status`, { is_active });
  },

  // ── Reviews ────────────────────────────────────────────────────────────────

  getReviews: (): Promise<Review[]> => {
    return apiClient.get(ENDPOINTS.admin.reviews);
  },

  approveReview: (id: string, isApproved: boolean): Promise<Review> => {
    return apiClient.patch(`${ENDPOINTS.admin.reviews}/${id}/approve`, { isApproved });
  },

  deleteReview: (id: string): Promise<{ success: true }> => {
    return apiClient.delete(`${ENDPOINTS.admin.reviews}/${id}`);
  },

  // ── Contacts ───────────────────────────────────────────────────────────────

  getContacts: (status?: ContactStatus | 'all'): Promise<any[]> => {
    const qs = status && status !== 'all' ? `?status=${status}` : '';
    return apiClient.get(`${ENDPOINTS.admin.contacts}${qs}`);
  },

  updateContactStatus: (id: string, status: ContactStatus): Promise<any> => {
    return apiClient.patch(`${ENDPOINTS.admin.contacts}/${id}/status`, { status });
  },

  deleteContact: (id: string): Promise<{ success: true }> => {
    return apiClient.delete(`${ENDPOINTS.admin.contacts}/${id}`);
  },
};
