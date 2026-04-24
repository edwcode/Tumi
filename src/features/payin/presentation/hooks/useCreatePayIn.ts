import { useState } from 'react';
import { usePayInStore } from '@features/payin/application/usePayInStore';
import { extractMessage } from '@core/utils/error';
import type { CreatePayInTransformed } from '@features/payin/validation/createPayInSchema';
import type { CreateScreenProps } from '@navigation/types';

export function useCreatePayIn(navigation: CreateScreenProps['navigation']) {
  const { isCreating, createTransaction } = usePayInStore();
  const [createError, setCreateError] = useState<string | null>(null);

  async function handleSubmit(data: CreatePayInTransformed) {
    setCreateError(null);
    try {
      const created = await createTransaction(data);
      navigation.navigate('PayInDetail', { id: created.id });
    } catch (err: unknown) {
      setCreateError(extractMessage(err));
    }
  }

  return { isCreating, createError, handleSubmit };
}
