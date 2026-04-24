import { ENDPOINTS } from '@core/constants/api';
import type {
  CreatePayInRequest,
  ListPayInResponse,
  PayIn,
} from '@domain/entities/PayIn';
import type { IPayInRepository } from '@domain/repositories/IPayInRepository';
import { payinClient } from '@infrastructure/api/payinClient';

class PayInRepository implements IPayInRepository {
  async create(payload: CreatePayInRequest): Promise<PayIn> {
    const { data } = await payinClient.post<PayIn>(ENDPOINTS.PAYIN, payload);
    return data;
  }

  async getById(id: string): Promise<PayIn> {
    const { data } = await payinClient.get<PayIn>(ENDPOINTS.PAYIN_BY_ID(id));
    return data;
  }

  async list(): Promise<ListPayInResponse> {
    const { data } = await payinClient.get<ListPayInResponse>(ENDPOINTS.PAYIN);
    return data;
  }
}

export const payInRepository: IPayInRepository = new PayInRepository();
