import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '@hooks/useAuth';
import { useStores } from '@hooks/useStores';
import type { Store } from '@/types';
import { CreateStoreForm } from '@components/forms/CreateStoreForm';
import { Button } from '@components/common/Button';

export const DashboardPage = () => {
  const { data: user, isLoading: userLoading } = useUser();
  const { data: stores, isLoading: storesLoading } = useStores();
  const [showCreateForm, setShowCreateForm] = useState(false);

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-indigo-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const handleStoreCreated = () => {
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-custom py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}! 👋
              </h1>
              <p className="text-gray-600 text-base sm:text-lg">Manage your stores and grow your business</p>
            </div>
            {!showCreateForm && (
              <Button 
                onClick={() => setShowCreateForm(true)}
                size="lg"
                className="w-full sm:w-auto"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create Store
              </Button>
            )}
          </div>
        </div>

        {/* Create Store Form */}
        {showCreateForm && (
          <div className="card p-6 sm:p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Create New Store</h2>
                <p className="text-gray-600 mt-1">Set up your online store in minutes</p>
              </div>
              <button
                onClick={() => setShowCreateForm(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <CreateStoreForm onSuccess={handleStoreCreated} />
          </div>
        )}

        {/* Stores Grid */}
        {!showCreateForm && (
          <>
            {storesLoading ? (
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="flex flex-col items-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-indigo-600 mb-4"></div>
                  <p className="text-gray-600">Loading stores...</p>
                </div>
              </div>
            ) : stores && stores.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stores.map((store: Store) => (
                  <StoreCard key={store.id} store={store} />
                ))}
              </div>
            ) : (
              <div className="card p-12 sm:p-16 text-center">
                <div className="max-w-md mx-auto">
                  <div className="w-20 h-20 gradient-bg rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">No stores yet</h3>
                  <p className="text-gray-600 mb-8">
                    Get started by creating your first store and start selling online
                  </p>
                  <Button 
                    onClick={() => setShowCreateForm(true)}
                    size="lg"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Create Your First Store
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

const StoreCard = ({ store }: { store: Store }) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'active':
        return {
          color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )
        };
      case 'pending':
        return {
          color: 'bg-amber-100 text-amber-800 border-amber-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          )
        };
      case 'suspended':
        return {
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: null
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: null
        };
    }
  };

  const statusConfig = getStatusConfig(store.status);

  return (
    <div className="card card-hover p-6 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">{store.name.charAt(0).toUpperCase()}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
              {store.name}
            </h3>
            <p className="text-sm text-gray-500 truncate">{store.domainConfig.subdomain}.yourdomain.com</p>
          </div>
        </div>
        <span className={`px-3 py-1.5 text-xs font-semibold rounded-full border flex items-center gap-1.5 flex-shrink-0 ${statusConfig.color}`}>
          {statusConfig.icon}
          <span className="capitalize">{store.status}</span>
        </span>
      </div>

      {store.description && (
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">{store.description}</p>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="font-semibold text-gray-900">{store.currency}</span>
          <span>•</span>
          <span className="capitalize">{store.plan}</span>
        </div>
        <Link to={`/store/${store.id}`}>
          <Button variant="outline" size="sm" className="group-hover:border-indigo-300 group-hover:text-indigo-600">
            Manage
          </Button>
        </Link>
      </div>
    </div>
  );
};
