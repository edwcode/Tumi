import { createPayInSchema } from '../src/features/payin/validation/createPayInSchema';

const VALID_INPUT = {
  amount: '50.00',
  currency: 'USD',
  payment_method: 'card' as const,
  description: 'Test payment',
  payer_name: 'John Doe',
  payer_email: 'john@example.com',
  reference_id: 'ref-001',
};

describe('createPayInSchema', () => {
  describe('amount', () => {
    it('transforms decimal string to cents', () => {
      const result = createPayInSchema.parse(VALID_INPUT);
      expect(result.amount).toBe(5000);
    });

    it('rejects empty string', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, amount: '' }),
      ).toThrow();
    });

    it('rejects zero', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, amount: '0' }),
      ).toThrow();
    });

    it('rejects negative values', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, amount: '-10' }),
      ).toThrow();
    });

    it('handles integer amounts', () => {
      const result = createPayInSchema.parse({ ...VALID_INPUT, amount: '100' });
      expect(result.amount).toBe(10000);
    });
  });

  describe('currency', () => {
    it('accepts supported currencies', () => {
      const result = createPayInSchema.parse({ ...VALID_INPUT, currency: 'EUR' });
      expect(result.currency).toBe('EUR');
    });

    it('rejects unsupported currency', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, currency: 'XXX' }),
      ).toThrow();
    });
  });

  describe('payment_method', () => {
    it('accepts valid payment methods', () => {
      const methods = ['card', 'bank_transfer', 'cash', 'wallet'] as const;
      methods.forEach(method => {
        const result = createPayInSchema.parse({ ...VALID_INPUT, payment_method: method });
        expect(result.payment_method).toBe(method);
      });
    });

    it('rejects invalid payment method', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, payment_method: 'crypto' }),
      ).toThrow();
    });
  });

  describe('payer_email', () => {
    it('rejects malformed email', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, payer_email: 'not-an-email' }),
      ).toThrow();
    });
  });

  describe('reference_id', () => {
    it('rejects special characters', () => {
      expect(() =>
        createPayInSchema.parse({ ...VALID_INPUT, reference_id: 'ref #001' }),
      ).toThrow();
    });

    it('accepts hyphens and underscores', () => {
      const result = createPayInSchema.parse({
        ...VALID_INPUT,
        reference_id: 'ref_001-abc',
      });
      expect(result.reference_id).toBe('ref_001-abc');
    });
  });
});
