import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCollections, useDeleteCollection } from '@hooks/useCollections';
import { Button } from '@components/common/Button';
import type { Collection } from '@/types';

export const CollectionsPage = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useCollections(storeId || '', {
    search: search || undefined,
    isActive: activeFilter !== 'all' ? activeFilter === 'active' : undefined,
    page,
    limit: 20,
  });

  const deleteCollection = useDeleteCollection(storeId || '');

  const handleDelete = async (collectionId: string) => {
    if (window.confirm('Are you sure you want to delete this collection?')) {
      await deleteCollection.mutateAsync(collectionId);
    }
  };

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-indigo-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center text-red-600">Error loading collections</div>
      </div>
    );
  }

  const collections = data?.data || [];
  const pagination = data || { page: 1, totalPages: 1, total: 0 };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Collections</h1>
          <p className="text-gray-600 text-sm sm:text-base">Organize products into collections</p>
        </div>
        <Button size="lg" className="w-full sm:w-auto">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Collection
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search collections..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-field w-full"
          />
        </div>
        <select
          value={activeFilter}
          onChange={(e) => {
            setActiveFilter(e.target.value);
            setPage(1);
          }}
          className="input-field w-full sm:w-auto sm:min-w-[150px]"
        >
          <option value="all">All Collections</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      {/* Collections Grid */}
      {collections.length === 0 ? (
        <div className="card p-12 text-center">
          <svg
            className="w-16 h-16 text-gray-400 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No collections found</h3>
          <p className="text-gray-600 mb-4">
            {search
              ? 'Try adjusting your search filters'
              : 'Get started by creating your first collection'}
          </p>
          <Button>Create Collection</Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
            {collections.map((collection: Collection) => (
              <div key={collection.id} className="card card-hover p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 truncate">{collection.name}</h3>
                    {collection.description && (
                      <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{collection.description}</p>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full flex-shrink-0 ml-2 ${
                      collection.isActive
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {collection.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                {collection.image && (
                  <div className="mb-4">
                    <img
                      src={collection.image}
                      alt={collection.name}
                      className="w-full h-40 sm:h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                <div className="mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-gray-600">Products</span>
                    <span className="text-base sm:text-lg font-bold text-gray-900">
                      {collection.productCount || 0}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <Button variant="outline" size="sm" className="flex-1 text-xs sm:text-sm">
                    Manage
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(collection.id)}
                    disabled={deleteCollection.isPending}
                    className="text-xs sm:text-sm"
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
              <p className="text-sm text-gray-600 text-center sm:text-left">
                Showing {((page - 1) * 20) + 1} to {Math.min(page * 20, pagination.total)} of{' '}
                {pagination.total} collections
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={page === pagination.totalPages}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

