import apiClient from '@config/api';
import type { ApiResponse, Product, CreateProductData, PaginatedResponse } from '@/types';

export const productService = {
  create: async (storeId: string, data: CreateProductData): Promise<Product> => {
    const response = await apiClient.post<ApiResponse<Product>>(
      `/stores/${storeId}/products`,
      data
    );
    return response.data.data;
  },

  getAll: async (
    storeId: string,
    params?: {
      status?: string;
      category?: string;
      search?: string;
      page?: number;
      limit?: number;
    }
  ): Promise<PaginatedResponse<Product>> => {
    const response = await apiClient.get<ApiResponse<Product[]> & { pagination?: any }>(
      `/stores/${storeId}/products`,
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

  getById: async (storeId: string, productId: string): Promise<Product> => {
    const response = await apiClient.get<ApiResponse<Product>>(
      `/stores/${storeId}/products/${productId}`
    );
    return response.data.data;
  },

  update: async (
    storeId: string,
    productId: string,
    data: Partial<CreateProductData>
  ): Promise<Product> => {
    const response = await apiClient.put<ApiResponse<Product>>(
      `/stores/${storeId}/products/${productId}`,
      data
    );
    return response.data.data;
  },

  delete: async (storeId: string, productId: string): Promise<void> => {
    await apiClient.delete(`/stores/${storeId}/products/${productId}`);
  },
};

