import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { collectionService } from '@services/collection.service';
import type { CreateCollectionData } from '@/types';

export const useCollections = (
  storeId: string,
  params?: {
    isActive?: boolean;
    search?: string;
    page?: number;
    limit?: number;
  }
) => {
  return useQuery({
    queryKey: ['collections', storeId, params],
    queryFn: () => collectionService.getAll(storeId, params),
    enabled: !!storeId,
  });
};

export const useCollection = (storeId: string, collectionId: string) => {
  return useQuery({
    queryKey: ['collection', storeId, collectionId],
    queryFn: () => collectionService.getById(storeId, collectionId),
    enabled: !!storeId && !!collectionId,
  });
};

export const useCreateCollection = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCollectionData) => collectionService.create(storeId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections', storeId] });
    },
  });
};

export const useUpdateCollection = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      collectionId,
      data,
    }: {
      collectionId: string;
      data: Partial<CreateCollectionData>;
    }) => collectionService.update(storeId, collectionId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['collections', storeId] });
      queryClient.invalidateQueries({
        queryKey: ['collection', storeId, variables.collectionId],
      });
    },
  });
};

export const useDeleteCollection = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (collectionId: string) => collectionService.delete(storeId, collectionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['collections', storeId] });
    },
  });
};

export const useAddProductsToCollection = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      collectionId,
      productIds,
    }: {
      collectionId: string;
      productIds: string[];
    }) => collectionService.addProducts(storeId, collectionId, productIds),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['collections', storeId] });
      queryClient.invalidateQueries({
        queryKey: ['collection', storeId, variables.collectionId],
      });
    },
  });
};

export const useRemoveProductsFromCollection = (storeId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      collectionId,
      productIds,
    }: {
      collectionId: string;
      productIds: string[];
    }) => collectionService.removeProducts(storeId, collectionId, productIds),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['collections', storeId] });
      queryClient.invalidateQueries({
        queryKey: ['collection', storeId, variables.collectionId],
      });
    },
  });
};

