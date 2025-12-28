import { useParams } from 'react-router-dom';
import { useStore } from '@hooks/useStores';
import { getStoreUrl } from '@services/store.service';

export const StoreHomePage = () => {
  const { storeId } = useParams<{ storeId: string }>();
  const { data: store, isLoading, error } = useStore(storeId || '');

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-indigo-600 mb-4"></div>
            <p className="text-gray-600">Loading store...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !store) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Store not found</h2>
          <p className="text-gray-600">The store you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const storeUrl = getStoreUrl(store.domainConfig.subdomain);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{store.name}</h1>
        <p className="text-gray-600 text-sm sm:text-base">{store.description || 'No description provided'}</p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mt-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold w-fit ${
            store.status === 'active' 
              ? 'bg-emerald-100 text-emerald-800' 
              : store.status === 'pending'
              ? 'bg-amber-100 text-amber-800'
              : 'bg-gray-100 text-gray-800'
          }`}>
            {store.status.charAt(0).toUpperCase() + store.status.slice(1)}
          </span>
          <span className="text-sm text-gray-600 break-all sm:break-normal">
            Store URL: <span className="font-mono text-indigo-600">{storeUrl}</span>
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
        <div className="card p-6">
          <div className="text-sm text-gray-600 mb-1">Total Orders</div>
          <div className="text-3xl font-bold text-gray-900">0</div>
          <div className="text-xs text-gray-500 mt-2">No orders yet</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-gray-600 mb-1">Total Revenue</div>
          <div className="text-3xl font-bold text-gray-900">{store.currency} 0</div>
          <div className="text-xs text-gray-500 mt-2">Start selling to see revenue</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-gray-600 mb-1">Products</div>
          <div className="text-3xl font-bold text-gray-900">0</div>
          <div className="text-xs text-gray-500 mt-2">No products yet</div>
        </div>
        <div className="card p-6">
          <div className="text-sm text-gray-600 mb-1">Store Balance</div>
          <div className="text-3xl font-bold text-gray-900">{store.currency} 0</div>
          <div className="text-xs text-gray-500 mt-2">Pending payouts</div>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Analytics</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">View detailed analytics and insights about your store performance, sales trends, and customer behavior.</p>
        </div>

        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Revenue Insights</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Track your revenue, commission breakdown, and payout history in one place.</p>
        </div>

        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Customer Management</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Manage your customers, view purchase history, and build customer relationships.</p>
        </div>

        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Security & Compliance</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Monitor security events, access logs, and ensure compliance with regulations.</p>
        </div>

        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Custom Domain</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Connect your custom domain and enable SSL for a professional storefront.</p>
        </div>

        <div className="card card-hover p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Marketing Tools</h3>
              <p className="text-sm text-gray-600">Coming soon</p>
            </div>
          </div>
          <p className="text-sm text-gray-600">Create campaigns, manage discounts, and grow your customer base with marketing tools.</p>
        </div>
      </div>
    </div>
  );
};

