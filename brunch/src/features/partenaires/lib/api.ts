import { ENDPOINTS } from "@/constants";
import type { PartnerFormValues } from "../types";
import apiClient from "@/services/api.config";

export const partnersApi = {
  submitRequest: (data: PartnerFormValues) => {
    return apiClient.post(ENDPOINTS.partners.list, data);
  },
};
