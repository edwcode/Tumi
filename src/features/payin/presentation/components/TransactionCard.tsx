import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { formatCurrency, formatDate } from '@core/utils/date';
import type { PayIn } from '@domain/entities/PayIn';
import { StatusBadge } from './StatusBadge';
import { styles } from './TransactionCard.styles';

interface TransactionCardProps {
  transaction: PayIn;
  onPress: (id: string) => void;
}

export function TransactionCard({ transaction, onPress }: TransactionCardProps) {
  const { id, amount, currency, payer_name, reference_id, status, created_at } =
    transaction;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(id)}>
      <View style={styles.header}>
        <Text style={styles.amount} numberOfLines={1}>
          {formatCurrency(amount, currency)}
        </Text>
        <StatusBadge status={status} size="sm" />
      </View>

      <Text style={styles.payerName} numberOfLines={1}>
        {payer_name}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.referenceId} numberOfLines={1}>
          {reference_id}
        </Text>
        <Text style={styles.date}>{formatDate(created_at)}</Text>
      </View>
    </Pressable>
  );
}
