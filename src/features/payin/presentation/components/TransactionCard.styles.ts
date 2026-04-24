import { StyleSheet } from 'react-native';
import { colors, shadows } from '@core/theme';

export const styles = StyleSheet.create({
  card: {
    ...shadows.card,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    gap: 6,
  },
  cardPressed: {
    opacity: 0.75,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  amount: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.neutral900,
    flex: 1,
    marginRight: 8,
  },
  payerName: {
    fontSize: 14,
    color: colors.neutral700,
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  referenceId: {
    fontSize: 12,
    color: colors.neutral400,
    flex: 1,
    marginRight: 8,
  },
  date: {
    fontSize: 12,
    color: colors.neutral400,
  },
});
