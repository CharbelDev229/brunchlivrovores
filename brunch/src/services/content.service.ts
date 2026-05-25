import { ENDPOINTS } from '@/constants';
import apiClient from './api.config';

export const contentService = {
  getSettings: (): Promise<any> => {
    return apiClient.get(ENDPOINTS.tickets.settings);
  },

  getAllSiteContent: (): Promise<any> => {
    return apiClient.get(ENDPOINTS.tickets.content);
  }
};
