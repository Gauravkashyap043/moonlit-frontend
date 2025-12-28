import apiClient from '@config/api';
import type { ApiResponse, Store, CreateStoreData } from '@/types';

export const storeService = {
  create: async (data: CreateStoreData): Promise<Store> => {
    const response = await apiClient.post<ApiResponse<Store>>('/stores', data);
    return response.data.data;
  },

  getAll: async (): Promise<Store[]> => {
    const response = await apiClient.get<ApiResponse<Store[]>>('/stores');
    return response.data.data;
  },

  getById: async (storeId: string): Promise<Store> => {
    const response = await apiClient.get<ApiResponse<Store>>(`/stores/${storeId}`);
    return response.data.data;
  },

  update: async (storeId: string, data: Partial<CreateStoreData>): Promise<Store> => {
    const response = await apiClient.put<ApiResponse<Store>>(`/stores/${storeId}`, data);
    return response.data.data;
  },

  delete: async (storeId: string): Promise<void> => {
    await apiClient.delete(`/stores/${storeId}`);
  },
};

// Helper to get store URL
export const getStoreUrl = (subdomain: string): string => {
  // In production, this would be: https://${subdomain}.yourdomain.com
  // For now, return the subdomain for reference
  return `${subdomain}.yourdomain.com`;
};
