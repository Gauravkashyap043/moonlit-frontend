// Common types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'seller' | 'staff';
  status: 'active' | 'inactive' | 'suspended';
  emailVerified: boolean;
  phone?: string;
  createdAt: string;
  updatedAt: string;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  role?: 'seller' | 'admin';
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

// Store types
export interface Store {
  id: string;
  name: string;
  slug: string;
  ownerId: string;
  description?: string;
  logo?: string;
  banner?: string;
  contactEmail: string;
  contactPhone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  domainConfig: {
    subdomain: string;
    customDomain?: string;
    customDomainVerified: boolean;
    sslEnabled: boolean;
  };
  status: 'active' | 'inactive' | 'suspended' | 'pending';
  plan: 'free' | 'basic' | 'pro' | 'enterprise';
  commissionRate: number;
  payoutDelayDays: number;
  currency: string;
  timezone: string;
  settings: {
    allowCod: boolean;
    allowGuestCheckout: boolean;
    requireEmailVerification: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateStoreData {
  name: string;
  slug: string;
  description?: string;
  contactEmail: string;
  contactPhone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  currency?: string;
  timezone?: string;
}

// Product types
export interface ProductVariant {
  name: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  cost: number;
  inventory: number;
  weight?: number;
  barcode?: string;
}

export interface ProductImage {
  url: string;
  alt?: string;
  isPrimary: boolean;
}

export interface Product {
  id: string;
  storeId: string;
  title: string;
  description?: string;
  slug: string;
  sku?: string;
  status: 'draft' | 'active' | 'out_of_stock' | 'archived';
  type: 'physical' | 'digital' | 'service';
  category?: {
    id: string;
    name: string;
    slug: string;
  };
  tags: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  metaTitle?: string;
  metaDescription?: string;
  requiresShipping: boolean;
  weight?: number;
  taxable: boolean;
  taxCode?: string;
  trackInventory: boolean;
  allowBackorder: boolean;
  viewCount: number;
  salesCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  title: string;
  slug?: string;
  description?: string;
  sku?: string;
  status?: 'draft' | 'active' | 'out_of_stock' | 'archived';
  type?: 'physical' | 'digital' | 'service';
  category?: string;
  tags?: string[];
  images?: ProductImage[];
  variants?: ProductVariant[];
  metaTitle?: string;
  metaDescription?: string;
  requiresShipping?: boolean;
  weight?: number;
  taxable?: boolean;
  taxCode?: string;
  trackInventory?: boolean;
  allowBackorder?: boolean;
}

// Collection types
export interface Collection {
  id: string;
  storeId: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  banner?: string;
  isActive: boolean;
  sortOrder: number;
  productIds: Array<{
    id: string;
    title: string;
    slug: string;
    images: ProductImage[];
    status: string;
  }>;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCollectionData {
  name: string;
  slug?: string;
  description?: string;
  image?: string;
  banner?: string;
  isActive?: boolean;
  sortOrder?: number;
  productIds?: string[];
}
