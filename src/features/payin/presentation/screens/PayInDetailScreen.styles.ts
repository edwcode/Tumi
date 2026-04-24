import { Platform, StyleSheet } from 'react-native';
import { colors, layout, shadows, typography } from '@core/theme';

export const rowStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral100,
  },
  label: {
    ...typography.caption,
    flex: 1,
  },
  value: {
    fontSize: 13,
    color: colors.neutral900,
    fontWeight: '500',
    flex: 2,
    textAlign: 'right',
  },
  mono: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 12,
  },
});

export const styles = StyleSheet.create({
  container: {
    ...layout.container,
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 40,
  },
  centered: {
    ...layout.centered,
    padding: 24,
    gap: 8,
  },
  loadingText: {
    ...typography.bodySecondary,
    marginTop: 8,
  },
  errorIcon: {
    fontSize: 40,
    marginBottom: 4,
  },
  errorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.neutral900,
  },
  errorMessage: {
    ...typography.caption,
    textAlign: 'center',
  },
  retryButton: {
    ...layout.primaryButton,
    marginTop: 12,
    paddingHorizontal: 24,
  },
  retryLabel: {
    ...typography.buttonLabel,
  },
  statusSection: {
    ...shadows.card,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    gap: 12,
  },
  amountDisplay: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.neutral900,
  },
  failureBox: {
    backgroundColor: colors.errorLight,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
    borderRadius: 8,
    padding: 14,
    gap: 4,
  },
  failureLabel: {
    ...typography.sectionLabel,
    color: colors.error,
    letterSpacing: 0.5,
  },
  failureMessage: {
    ...typography.errorText,
  },
  card: {
    ...shadows.card,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  sectionTitle: {
    ...typography.sectionLabel,
    paddingTop: 12,
    paddingBottom: 4,
  },
});
