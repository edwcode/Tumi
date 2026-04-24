import { useEffect, useCallback } from 'react';
import { usePayInStore } from '@features/payin/application/usePayInStore';

export function usePayInDetail(id: string) {
  const {
    selectedTransaction,
    isLoadingDetail,
    detailError,
    fetchById,
    clearSelected,
  } = usePayInStore();

  const load = useCallback(() => {
    fetchById(id);
  }, [fetchById, id]);

  useEffect(() => {
    load();
    return () => {
      clearSelected();
    };
  }, [load, clearSelected]);

  return {
    transaction: selectedTransaction,
    isLoading: isLoadingDetail,
    error: detailError,
    retry: load,
  };
}
