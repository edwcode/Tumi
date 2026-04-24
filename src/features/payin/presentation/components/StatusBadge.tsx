import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '@core/theme';
import type { PayInStatus } from '@domain/entities/PayIn';
import { styles } from './StatusBadge.styles';

type BadgeSize = 'sm' | 'md';

interface StatusBadgeProps {
  status: PayInStatus;
  size?: BadgeSize;
}

const STATUS_CONFIG: Record<
  PayInStatus,
  { label: string; bg: string; text: string }
> = {
  CREATED: { label: 'Created', bg: colors.neutral200, text: colors.neutral600 },
  VALIDATED: { label: 'Validated', bg: colors.primaryLight, text: colors.primary },
  PROCESSED: { label: 'Processed', bg: colors.successLight, text: colors.success },
  FAILED: { label: 'Failed', bg: colors.errorLight, text: colors.error },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        isSmall && styles.badgeSm,
      ]}>
      <Text
        style={[
          styles.label,
          { color: config.text },
          isSmall && styles.labelSm,
        ]}>
        {config.label}
      </Text>
    </View>
  );
}
