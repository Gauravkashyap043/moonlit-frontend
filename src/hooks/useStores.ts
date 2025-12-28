import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { storeService } from '@services/store.service';
import type { CreateStoreData } from '@/types';

export const useStores = () => {
  return useQuery({
    queryKey: ['stores'],
    queryFn: () => storeService.getAll(),
    staleTime: 2 * 60 * 1000,
  });
};

export const useCreateStore = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStoreData) => storeService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stores'] });
    },
  });
};

export const useStore = (storeId: string) => {
  return useQuery({
    queryKey: ['store', storeId],
    queryFn: () => storeService.getById(storeId),
    enabled: !!storeId,
  });
};
