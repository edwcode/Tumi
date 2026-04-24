import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@core/theme';
import { formatCurrency, formatDateTime } from '@core/utils/date';
import { StatusBadge } from '@features/payin/presentation/components/StatusBadge';
import { usePayInDetail } from '@features/payin/presentation/hooks/usePayInDetail';
import { PAYMENT_METHOD_LABELS } from '@features/payin/validation/createPayInSchema';
import { styles, rowStyles } from './PayInDetailScreen.styles';
import type { PayInDetailScreenProps } from '@navigation/types';

export function PayInDetailScreen({ route }: PayInDetailScreenProps) {
  const { id } = route.params;
  const { transaction, isLoading, error, retry } = usePayInDetail(id);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading transaction…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorIcon}>⚠</Text>
        <Text style={styles.errorTitle}>Could not load transaction</Text>
        <Text style={styles.errorMessage}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={retry}>
          <Text style={styles.retryLabel}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!transaction) {
    return null;
  }

  const t = transaction;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>

        <View style={styles.statusSection}>
          <Text style={styles.amountDisplay}>
            {formatCurrency(t.amount, t.currency)}
          </Text>
          <StatusBadge status={t.status} size="md" />
        </View>

        {t.status === 'FAILED' && t.error_message ? (
          <View style={styles.failureBox}>
            <Text style={styles.failureLabel}>Failure reason</Text>
            <Text style={styles.failureMessage}>{t.error_message}</Text>
          </View>
        ) : null}

        <View style={styles.card}>
          <Row label="Transaction ID" value={t.id} mono />
          <Row label="Status" value={t.status} />
          <Row label="Reference ID" value={t.reference_id} mono />
          <Row label="Currency" value={t.currency} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Payer</Text>
          <Row label="Name" value={t.payer_name} />
          <Row label="Email" value={t.payer_email} />
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Details</Text>
          <Row label="Payment method" value={PAYMENT_METHOD_LABELS[t.payment_method]} />
          <Row label="Description" value={t.description} />
          <Row label="Created" value={formatDateTime(t.created_at)} />
          <Row label="Updated" value={formatDateTime(t.updated_at)} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <View style={rowStyles.row}>
      <Text style={rowStyles.label}>{label}</Text>
      <Text
        style={[rowStyles.value, mono && rowStyles.mono]}
        numberOfLines={2}
        selectable>
        {value}
      </Text>
    </View>
  );
}
