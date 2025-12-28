export const APP_NAME = 'Moonlit';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  STORE_DASHBOARD: '/store/:storeId',
  STORE_ANALYTICS: '/store/:storeId/analytics',
  STORE_PRODUCTS: '/store/:storeId/products',
  STORE_ORDERS: '/store/:storeId/orders',
  STORE_SETTINGS: '/store/:storeId/settings',
  PROFILE: '/profile',
  STORES: '/stores',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
  USER: {
    PROFILE: '/user/profile',
    UPDATE: '/user/update',
  },
  STORE: {
    CREATE: '/stores',
    GET_ALL: '/stores',
    GET_BY_ID: '/stores/:storeId',
    UPDATE: '/stores/:storeId',
    DELETE: '/stores/:storeId',
  },
} as const;
