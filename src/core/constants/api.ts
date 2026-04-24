export const BASE_URL = 'http://localhost:3000';

export const ENDPOINTS = {
  PAYIN: '/api/v1/payin',
  PAYIN_BY_ID: (id: string) => `/api/v1/payin/${id}`,
} as const;
