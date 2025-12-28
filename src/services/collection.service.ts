import apiClient from '@config/api';
import type { ApiResponse, Collection, CreateCollectionData, PaginatedResponse } from '@/types';

export const collectionService = {
  create: async (storeId: string, data: CreateCollectionData): Promise<Collection> => {
    const response = await apiClient.post<ApiResponse<Collection>>(
      `/stores/${storeId}/collections`,
      data
    );
    return response.data.data;
  },

  getAll: async (
    storeId: string,
    params?: {
      isActive?: boolean;
      search?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<PaginatedResponse<Collection>> => {
    const response = await apiClient.get<ApiResponse<Collection[]> & { pagination?: any }>(
      `/stores/${storeId}/collections`,
      { params }
    );
    return {
      data: response.data.data,
      total: response.data.pagination?.total || 0,
      page: response.data.pagination?.page || 1,
      limit: response.data.pagination?.limit || 20,
      totalPages: response.data.pagination?.totalPages || 1,
    };
  },

  getById: async (storeId: string, collectionId: string): Promise<Collection> => {
    const response = await apiClient.get<ApiResponse<Collection>>(
      `/stores/${storeId}/collections/${collectionId}`
    );
    return response.data.data;
  },

  update: async (
    storeId: string,
    collectionId: string,
    data: Partial<CreateCollectionData>
  ): Promise<Collection> => {
    const response = await apiClient.put<ApiResponse<Collection>>(
      `/stores/${storeId}/collections/${collectionId}`,
      data
    );
    return response.data.data;
  },

  delete: async (storeId: string, collectionId: string): Promise<void> => {
    await apiClient.delete(`/stores/${storeId}/collections/${collectionId}`);
  },

  addProducts: async (
    storeId: string,
    collectionId: string,
    productIds: string[]
  ): Promise<void> => {
    await apiClient.post(`/stores/${storeId}/collections/${collectionId}/products`, {
      productIds,
    });
  },

  removeProducts: async (
    storeId: string,
    collectionId: string,
    productIds: string[]
  ): Promise<void> => {
    await apiClient.delete(`/stores/${storeId}/collections/${collectionId}/products`, {
      data: { productIds },
    });
  },
};

