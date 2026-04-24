import React from 'react';
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@core/theme';
import { EmptyState } from '@features/payin/presentation/components/EmptyState';
import { TransactionCard } from '@features/payin/presentation/components/TransactionCard';
import { usePayInHistory } from '@features/payin/presentation/hooks/usePayInHistory';
import { styles } from './PayInHistoryScreen.styles';
import type { HistoryScreenProps } from '@navigation/types';

export function PayInHistoryScreen({ navigation }: HistoryScreenProps) {
  const {
    transactions,
    isLoadingList,
    listError,
    searchId,
    setSearchId,
    handleCardPress,
    goToCreate,
    handleSearch,
    fetchList,
  } = usePayInHistory(navigation);

  if (isLoadingList && transactions.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        {transactions.length > 0 ? (
          <Text style={styles.count}>{transactions.length} transactions</Text>
        ) : null}
      </View>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by transaction ID…"
          placeholderTextColor={colors.neutral400}
          value={searchId}
          onChangeText={setSearchId}
          autoCapitalize="none"
          returnKeyType="search"
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity
          style={styles.searchButton}
          onPress={handleSearch}
          activeOpacity={0.7}>
          <Text style={styles.searchButtonLabel}>Search</Text>
        </TouchableOpacity>
      </View>

      {listError ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{listError}</Text>
          <TouchableOpacity onPress={fetchList}>
            <Text style={styles.retryLink}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}

      {!listError && transactions.length === 0 ? (
        <EmptyState
          icon="📋"
          title="No transactions yet"
          subtitle="Your created PayIn transactions will appear here."
          actionLabel="Create one"
          onAction={goToCreate}
        />
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TransactionCard transaction={item} onPress={handleCardPress} />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshing={isLoadingList && transactions.length > 0}
          onRefresh={fetchList}
        />
      )}
    </SafeAreaView>
  );
}
