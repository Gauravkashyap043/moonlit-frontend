import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@components/common/Button';
import { Input } from './Input';
import { useCreateStore } from '@hooks/useStores';
import { generateSlug } from '@utils/slug';
import type { CreateStoreData } from '@/types';

const createStoreSchema = z.object({
  name: z.string().min(2, 'Store name must be at least 2 characters').max(100),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  description: z.string().max(1000).optional(),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().optional(),
  address: z.object({
    street: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    country: z.string().optional(),
    zipCode: z.string().optional(),
  }).optional(),
  currency: z.string().length(3),
  timezone: z.string(),
});

type CreateStoreFormData = z.infer<typeof createStoreSchema>;

interface CreateStoreFormProps {
  onSuccess?: () => void;
}

export const CreateStoreForm = ({ onSuccess }: CreateStoreFormProps) => {
  const createStore = useCreateStore();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<CreateStoreFormData>({
    resolver: zodResolver(createStoreSchema),
    defaultValues: {
      currency: 'USD',
      timezone: 'UTC',
    },
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setValue('name', name);
    if (name) {
      setValue('slug', generateSlug(name));
    }
  };

  const onSubmit = async (data: CreateStoreFormData) => {
    try {
      await createStore.mutateAsync(data as CreateStoreData);
      onSuccess?.();
    } catch (error) {
      console.error('Error creating store:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Store Name *"
        {...register('name')}
        onChange={handleNameChange}
        placeholder="My Awesome Store"
        error={errors.name?.message}
      />

      <Input
        label="Store Slug *"
        {...register('slug')}
        placeholder="my-awesome-store"
        error={errors.slug?.message}
      />
      <p className="text-xs text-gray-500 -mt-2">
        This will be used in your store URL (e.g., mystore.yourdomain.com)
      </p>

      <div>
        <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
          Description
        </label>
        <textarea
          {...register('description')}
          id="description"
          rows={3}
          className="input-field resize-none"
          placeholder="Tell customers about your store..."
        />
        {errors.description && (
          <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {errors.description.message}
          </p>
        )}
      </div>

      <Input
        label="Contact Email *"
        type="email"
        {...register('contactEmail')}
        placeholder="contact@example.com"
        error={errors.contactEmail?.message}
      />

      <Input
        label="Contact Phone"
        type="tel"
        {...register('contactPhone')}
        placeholder="+1 (555) 123-4567"
        error={errors.contactPhone?.message}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Currency"
          {...register('currency')}
          placeholder="USD"
          error={errors.currency?.message}
        />
        <Input
          label="Timezone"
          {...register('timezone')}
          placeholder="UTC"
          error={errors.timezone?.message}
        />
      </div>

      {createStore.error && (
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-red-500 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">
                {(createStore.error as Error).message || 'Failed to create store'}
              </p>
            </div>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full" isLoading={createStore.isPending}>
        Create Store
      </Button>
    </form>
  );
};
