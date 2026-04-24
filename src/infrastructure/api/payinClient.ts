import axios from 'axios';
import type { AxiosError } from 'axios';
import { BASE_URL } from '@core/constants/api';
import type { ApiError } from '@domain/entities/PayIn';

export const payinClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
});

payinClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    const apiError: ApiError = {
      code: 'UNKNOWN_ERROR',
      message: 'An unexpected error occurred.',
    };

    if (error.code === 'ECONNABORTED') {
      apiError.code = 'TIMEOUT';
      apiError.message = 'Request timed out. Please try again.';
    } else if (!error.response) {
      apiError.code = 'NETWORK_ERROR';
      apiError.message = 'Unable to reach the server. Check your connection.';
    } else {
      const data = error.response.data as Partial<ApiError>;
      apiError.code = data.code ?? `HTTP_${error.response.status}`;
      apiError.message = data.message ?? `Server error (${error.response.status})`;
      apiError.details = data.details;
    }

    return Promise.reject(apiError);
  },
);
