export type PayInStatus = 'CREATED' | 'VALIDATED' | 'PROCESSED' | 'FAILED';

export type PaymentMethod = 'card' | 'bank_transfer' | 'cash' | 'wallet';

export interface PayIn {
  id: string;
  amount: number;
  currency: string;
  description: string;
  payer_name: string;
  payer_email: string;
  reference_id: string;
  payment_method: PaymentMethod;
  status: PayInStatus;
  created_at: string;
  updated_at: string;
  error_message?: string;
}

export interface CreatePayInRequest {
  amount: number;
  currency: string;
  description: string;
  payer_name: string;
  payer_email: string;
  reference_id: string;
  payment_method: PaymentMethod;
}

export interface ListPayInResponse {
  data: PayIn[];
  total: number;
  page: number;
  per_page: number;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, string[]>;
}
