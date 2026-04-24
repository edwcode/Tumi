import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { usePayInStore } from '@features/payin/application/usePayInStore';
import type { HistoryScreenProps } from '@navigation/types';

export function usePayInHistory(navigation: HistoryScreenProps['navigation']) {
  const { transactions, isLoadingList, listError, fetchList } = usePayInStore();

  const [searchId, setSearchId] = useState('');

  useFocusEffect(
    useCallback(() => {
      fetchList();
    }, [fetchList]),
  );

  function handleCardPress(id: string) {
    navigation.navigate('PayInDetail', { id });
  }

  function goToCreate() {
    navigation.getParent()?.navigate('Tabs', { screen: 'Create' });
  }

  function handleSearch() {
    const trimmed = searchId.trim();
    if (!trimmed) {
      return;
    }
    navigation.navigate('PayInDetail', { id: trimmed });
  }

  return {
    transactions,
    isLoadingList,
    listError,
    searchId,
    setSearchId,
    handleCardPress,
    goToCreate,
    handleSearch,
    fetchList,
  };
}
