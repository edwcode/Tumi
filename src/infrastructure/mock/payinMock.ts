import type {
  CreatePayInRequest,
  ListPayInResponse,
  PayIn,
  PayInStatus,
} from '@domain/entities/PayIn';
import type { IPayInRepository } from '@domain/repositories/IPayInRepository';

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function generateId(): string {
  return `txn_${Math.random().toString(36).slice(2, 10)}`;
}

function now(): string {
  return new Date().toISOString();
}

const SEED_TRANSACTIONS: PayIn[] = [
  {
    id: 'txn_seed001',
    amount: 15000,
    currency: 'USD',
    description: 'Plan Pro – renewal Nov 2024',
    payer_name: 'Maria García',
    payer_email: 'maria.garcia@acme.io',
    reference_id: 'sub-pro-nov-2024',
    payment_method: 'card',
    status: 'PROCESSED',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 2 + 60000).toISOString(),
  },
  {
    id: 'txn_seed002',
    amount: 5000,
    currency: 'USD',
    description: 'UX audit – Q4 sprint',
    payer_name: 'Carlos Ruiz',
    payer_email: 'c.ruiz@freelance.dev',
    reference_id: 'audit-q4-2024',
    payment_method: 'bank_transfer',
    status: 'FAILED',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000 + 30000).toISOString(),
    error_message: 'Card declined by issuer',
  },
  {
    id: 'txn_seed003',
    amount: 22500,
    currency: 'EUR',
    description: 'Invoice #2024-0042',
    payer_name: 'Ana Martínez',
    payer_email: 'ana.mtz@studio.es',
    reference_id: 'inv-2024-0042',
    payment_method: 'wallet',
    status: 'VALIDATED',
    created_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 3 + 15000).toISOString(),
  },
];

class PayInMock implements IPayInRepository {
  private store = new Map<string, PayIn>(
    SEED_TRANSACTIONS.map(t => [t.id, t]),
  );

  async create(payload: CreatePayInRequest): Promise<PayIn> {
    await delay(400);

    const transaction: PayIn = {
      ...payload,
      id: generateId(),
      status: 'CREATED',
      created_at: now(),
      updated_at: now(),
    };

    this.store.set(transaction.id, transaction);
    this.simulateProcessing(transaction.id);
    return { ...transaction };
  }

  async getById(id: string): Promise<PayIn> {
    await delay(150);

    const transaction = this.store.get(id);
    if (!transaction) {
      throw { code: 'NOT_FOUND', message: `Transaction not found: ${id}` };
    }
    return { ...transaction };
  }

  async list(): Promise<ListPayInResponse> {
    await delay(150);

    const data = Array.from(this.store.values()).sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );

    return { data, total: data.length, page: 1, per_page: 50 };
  }

  private simulateProcessing(id: string): void {
    setTimeout(() => {
      this.transition(id, 'VALIDATED');

      setTimeout(() => {
        if (Math.random() < 0.1) {
          const t = this.store.get(id);
          if (t) {
            this.store.set(id, {
              ...t,
              status: 'FAILED',
              updated_at: now(),
              error_message: 'Declined by issuer',
            });
          }
        } else {
          this.transition(id, 'PROCESSED');
        }
      }, 1200);
    }, 400);
  }

  private transition(id: string, status: PayInStatus): void {
    const t = this.store.get(id);
    if (t) {
      this.store.set(id, { ...t, status, updated_at: now() });
    }
  }
}

export const payinMock: IPayInRepository = new PayInMock();
