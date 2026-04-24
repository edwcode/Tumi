import type {
  CreatePayInRequest,
  ListPayInResponse,
  PayIn,
} from '@domain/entities/PayIn';

export interface IPayInRepository {
  create(payload: CreatePayInRequest): Promise<PayIn>;
  getById(id: string): Promise<PayIn>;
  list(): Promise<ListPayInResponse>;
}
