import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProducts, useDeleteProduct } from '@hooks/useProducts';
import { Button } from '@components/common/Button';
import type { Product } from '@/types';

export const ProductsPage = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useProducts(storeId || '', {
    search: search || undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    page,
    limit: 20,
  });

  const deleteProduct = useDeleteProduct(storeId || '');

  const handleDelete = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await deleteProduct.mutateAsync(productId);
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
        <div className="text-center text-red-600">Error loading products</div>
      </div>
    );
  }

  const products = data?.data || [];
  const pagination = data || { page: 1, totalPages: 1, total: 0 };

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Products</h1>
          <p className="text-gray-600 text-sm sm:text-base">Manage your product catalog</p>
        </div>
        <Button size="lg" className="w-full sm:w-auto">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="input-field w-full"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="input-field w-full sm:w-auto sm:min-w-[150px]"
        >
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="active">Active</option>
          <option value="out_of_stock">Out of Stock</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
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
              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-600 mb-4">
            {search ? 'Try adjusting your search filters' : 'Get started by creating your first product'}
          </p>
          <Button>Add Product</Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
            {products.map((product: Product) => (
              <div key={product.id} className="card card-hover p-4 sm:p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1 truncate">{product.title}</h3>
                    {product.sku && (
                      <p className="text-xs sm:text-sm text-gray-500 truncate">SKU: {product.sku}</p>
                    )}
                  </div>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full flex-shrink-0 ml-2 ${
                      product.status === 'active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : product.status === 'draft'
                        ? 'bg-gray-100 text-gray-800'
                        : product.status === 'out_of_stock'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                {product.images && product.images.length > 0 && (
                  <div className="mb-4">
                    <img
                      src={product.images[0].url}
                      alt={product.images[0].alt || product.title}
                      className="w-full h-40 sm:h-48 object-cover rounded-lg"
                    />
                  </div>
                )}

                {product.variants && product.variants.length > 0 && (
                  <div className="mb-4">
                    <p className="text-xs sm:text-sm text-gray-600 mb-2">
                      {product.variants.length} variant{product.variants.length > 1 ? 's' : ''}
                    </p>
                    <div className="text-base sm:text-lg font-bold text-gray-900">
                      ${product.variants[0].price.toFixed(2)}
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                  <Button variant="outline" size="sm" className="flex-1 text-xs sm:text-sm">
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(product.id)}
                    disabled={deleteProduct.isPending}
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
                {pagination.total} products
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

