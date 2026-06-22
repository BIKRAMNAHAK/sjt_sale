export const API_BASE_URL = 'https://your-api-url.com/api';

export const ApiRoutes = {
  login: '/login',
  attendance: '/attendance',
  customers: '/customers',
  items: '/items',
  units: '/units',
  places: '/places',
  trucks: '/trucks',
  saleEntry: '/sale-entry',
  paymentReceive: '/payment-receive',
  paymentReport: '/reports/payment',
  saleReport: '/reports/sale',
  ledger: '/reports/ledger',
};

export const Colors = {
  primary: '#2563EB',
  secondary: '#EC4899',
  success: '#10B981',
  warning: '#F97316',
  info: '#0EA5E9',
  danger: '#EF4444',
  background: '#F4F7FB',
  softBackground: '#F8FAFC',
  white: '#FFFFFF',
  text: '#111827',
  muted: '#6B7280',
  border: '#E5E7EB',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 8,
  md: 14,
  lg: 22,
};

export const Shadow = {
  soft: {elevation: 3, shadowColor: '#111827', shadowOffset: {width: 0, height: 5}, shadowOpacity: 0.08, shadowRadius: 12},
  card: {elevation: 6, shadowColor: '#111827', shadowOffset: {width: 0, height: 10}, shadowOpacity: 0.12, shadowRadius: 18},
};

export const masterMenus = [
  {
    title: 'Customer Master',
    icon: 'account-group',
    color: '#6C63FF',
    bg: '#EFEEFF',
  },
  {
    title: 'Item Master',
    icon: 'package-variant-closed',
    color: '#F97316',
    bg: '#FFF1E8',
  },
  {
    title: 'Unit Master',
    icon: 'scale-balance',
    color: '#10B981',
    bg: '#EAFBF4',
  },
  {
    title: 'Place Master',
    icon: 'map-marker-multiple',
    color: '#0EA5E9',
    bg: '#E7F7FE',
  },
  {
    title: 'Truck Master',
    icon: 'truck-delivery',
    color: '#EF4444',
    bg: '#FEECEC',
  },
];

export const reportMenus = [
  {
    title: 'Payment Report',
    icon: 'cash-multiple',
    color: '#10B981',
    bg: '#EAFBF4',
  },
  {
    title: 'Sale Report',
    icon: 'chart-line',
    color: '#F97316',
    bg: '#FFF1E8',
  },
  {
    title: 'Ledger',
    icon: 'book-open-variant',
    color: '#6C63FF',
    bg: '#EFEEFF',
  },
];

export const apiUrl = endpoint => `${API_BASE_URL}${endpoint}`;
