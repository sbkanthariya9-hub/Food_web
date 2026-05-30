// Order status options
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

// Order status labels and colors
export const ORDER_STATUS_CONFIG = {
  [ORDER_STATUS.PENDING]: { label: 'Pending', color: 'warning', class: 'status-pending' },
  [ORDER_STATUS.CONFIRMED]: { label: 'Confirmed', color: 'info', class: 'status-confirmed' },
  [ORDER_STATUS.PREPARING]: { label: 'Preparing', color: 'primary', class: 'status-preparing' },
  [ORDER_STATUS.OUT_FOR_DELIVERY]: { label: 'Out for Delivery', color: 'info', class: 'status-out_for_delivery' },
  [ORDER_STATUS.DELIVERED]: { label: 'Delivered', color: 'success', class: 'status-delivered' },
  [ORDER_STATUS.CANCELLED]: { label: 'Cancelled', color: 'danger', class: 'status-cancelled' }
};

// Payment methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  DIGITAL_WALLET: 'digital_wallet'
};

// Payment method labels
export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.CASH]: 'Cash on Delivery',
  [PAYMENT_METHODS.CARD]: 'Credit/Debit Card',
  [PAYMENT_METHODS.DIGITAL_WALLET]: 'Digital Wallet'
};

// User roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin'
};

// User role labels and colors
export const USER_ROLE_CONFIG = {
  [USER_ROLES.CUSTOMER]: { label: 'Customer', color: 'info', class: 'role-customer' },
  [USER_ROLES.ADMIN]: { label: 'Administrator', color: 'danger', class: 'role-admin' }
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password'
  },
  PRODUCTS: '/products',
  CATEGORIES: '/categories',
  ORDERS: '/orders',
  USERS: '/users',
  CONTACT: '/contact'
};

// Validation patterns
export const VALIDATION_PATTERNS = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^\+?[\d\s-()]{10,}$/,
  ZIP_CODE: /^\d{5}(-\d{4})?$/,
  PRICE: /^\d+(\.\d{1,2})?$/
};

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  CART: 'tastecorner_cart'
};

// Default pagination settings
export const PAGINATION_CONFIG = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  LIMIT_OPTIONS: [12, 24, 36, 48]
};

// Image configuration
export const IMAGE_CONFIG = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'],
  DEFAULT_PRODUCT_IMAGE: 'uploads/default.png'
};

// App configuration
export const APP_CONFIG = {
  NAME: 'TasteCorner',
  DESCRIPTION: 'Online Food Delivery Service',
  VERSION: '1.0.0',
  CONTACT_EMAIL: 'support@tastecorner.com',
  SUPPORT_PHONE: '(123) 456-7890',
  ADDRESS: 'Sutex, Surat, India'
};

// Feature flags
export const FEATURE_FLAGS = {
  ENABLE_ONLINE_PAYMENTS: false,
  ENABLE_REVIEWS: true,
  ENABLE_WISHLIST: true,
  ENABLE_NOTIFICATIONS: true
};

export default {
  ORDER_STATUS,
  ORDER_STATUS_CONFIG,
  PAYMENT_METHODS,
  PAYMENT_METHOD_LABELS,
  USER_ROLES,
  USER_ROLE_CONFIG,
  API_ENDPOINTS,
  VALIDATION_PATTERNS,
  STORAGE_KEYS,
  PAGINATION_CONFIG,
  IMAGE_CONFIG,
  APP_CONFIG,
  FEATURE_FLAGS
};