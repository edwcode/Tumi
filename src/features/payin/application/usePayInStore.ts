import { create } from 'zustand';
import type { CreatePayInRequest, PayIn } from '@domain/entities/PayIn';
import type { IPayInRepository } from '@domain/repositories/IPayInRepository';
import { payinMock } from '@infrastructure/mock/payinMock';
import { extractMessage } from '@core/utils/error';
// import { payInRepository } from '@infrastructure/repositories/PayInRepository';

const repository: IPayInRepository = payinMock;

type PayInStore = {
  transactions: PayIn[];
  selectedTransaction: PayIn | null;
  isLoadingList: boolean;
  isLoadingDetail: boolean;
  isCreating: boolean;
  listError: string | null;
  detailError: string | null;

  fetchList: () => Promise<void>;
  fetchById: (id: string) => Promise<void>;
  createTransaction: (payload: CreatePayInRequest) => Promise<PayIn>;
  clearSelected: () => void;
};

export const usePayInStore = create<PayInStore>((set, get) => ({
  transactions: [],
  selectedTransaction: null,
  isLoadingList: false,
  isLoadingDetail: false,
  isCreating: false,
  listError: null,
  detailError: null,

  fetchList: async () => {
    set({ isLoadingList: true, listError: null });
    try {
      const response = await repository.list();
      set({ transactions: response.data, isLoadingList: false });
    } catch (err: unknown) {
      set({ listError: extractMessage(err), isLoadingList: false });
    }
  },

  fetchById: async (id: string) => {
    set({ isLoadingDetail: true, detailError: null });
    try {
      const transaction = await repository.getById(id);
      set({ selectedTransaction: transaction, isLoadingDetail: false });
    } catch (err: unknown) {
      set({ detailError: extractMessage(err), isLoadingDetail: false });
    }
  },

  createTransaction: async (payload: CreatePayInRequest): Promise<PayIn> => {
    set({ isCreating: true });
    try {
      const created = await repository.create(payload);
      const current = get().transactions;
      set({ transactions: [created, ...current], isCreating: false });
      return created;
    } catch (err: unknown) {
      set({ isCreating: false });
      throw err;
    }
  },

  clearSelected: () => set({ selectedTransaction: null, detailError: null }),
}));

