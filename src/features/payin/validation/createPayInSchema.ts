import { z } from 'zod';
import type { PaymentMethod } from '@domain/entities/PayIn';

export const SUPPORTED_CURRENCIES = ['USD', 'EUR', 'PEN', 'COP', 'BRL'] as const;

export const CURRENCY_NAMES: Record<typeof SUPPORTED_CURRENCIES[number], string> = {
  USD: 'US Dollar',
  EUR: 'Euro',
  PEN: 'Peruvian Sol',
  COP: 'Colombian Peso',
  BRL: 'Brazilian Real',
};

export const PAYMENT_METHODS = [
  'card',
  'bank_transfer',
  'cash',
  'wallet',
] as const satisfies readonly PaymentMethod[];

export const PAYMENT_METHOD_LABELS: Record<typeof PAYMENT_METHODS[number], string> = {
  card: 'Credit / Debit Card',
  bank_transfer: 'Bank Transfer',
  cash: 'Cash',
  wallet: 'Digital Wallet',
};

export const createPayInSchema = z.object({
  amount: z
    .string({ required_error: 'Required' })
    .min(1, 'Required')
    .refine(val => !isNaN(Number(val)) && Number(val) > 0, {
      message: 'Must be greater than 0',
    })
    .transform(val => Math.round(Number(val) * 100)),

  currency: z.enum(SUPPORTED_CURRENCIES, {
    required_error: 'Required',
    message: `Must be one of: ${SUPPORTED_CURRENCIES.join(', ')}`,
  }),

  payment_method: z.enum(PAYMENT_METHODS, {
    required_error: 'Required',
    message: `Must be one of: ${PAYMENT_METHODS.join(', ')}`,
  }),

  description: z
    .string({ required_error: 'Required' })
    .min(3, 'Min 3 characters')
    .max(120, 'Max 120 characters'),

  payer_name: z
    .string({ required_error: 'Required' })
    .min(2, 'Min 2 characters')
    .max(80, 'Max 80 characters'),

  payer_email: z
    .string({ required_error: 'Required' })
    .email('Invalid email'),

  reference_id: z
    .string({ required_error: 'Required' })
    .min(4, 'Min 4 characters')
    .max(64, 'Max 64 characters')
    .regex(/^[a-zA-Z0-9_-]+$/, 'a-z, 0-9, - and _ only'),
});

export type CreatePayInFormValues = z.input<typeof createPayInSchema>;
export type CreatePayInTransformed = z.output<typeof createPayInSchema>;
