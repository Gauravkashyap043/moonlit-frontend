import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { productService } from '@services/product.service';
import type { CreateProductData } from '@/types';

export const useProducts = (
  storeId: string,
  params?: {
    status?: string;
    category?: string;
    search?: string;
    page?: number;
    limit?: number;
  }
) => {
  return useQuery({
    queryKey: ['products', storeId, params],
    queryFn: () => productService.getAll(storeId, params),
    enabled: !!storeId,
  });
};

export const useProduct = (storeId: string, productId: string) => {
  return useQuery({
    queryKey: ['product', storeId, productId],
    queryFn: () => productService.getById(storeId, productId),
    enabled: !!storeId && !!productId,
  });
};

export const useCreateProduct = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProductData) => productService.create(storeId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storeId] });
    },
  });
};

export const useUpdateProduct = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, data }: { productId: string; data: Partial<CreateProductData> }) =>
      productService.update(storeId, productId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['products', storeId] });
      queryClient.invalidateQueries({ queryKey: ['product', storeId, variables.productId] });
    },
  });
};

export const useDeleteProduct = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => productService.delete(storeId, productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products', storeId] });
    },
  });
};

