import { StyleSheet } from 'react-native';
import { colors, layout, typography } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    ...layout.container,
  },
  centered: {
    ...layout.centered,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    ...typography.screenTitle,
  },
  count: {
    fontSize: 13,
    color: colors.neutral400,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    ...layout.inputBase,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.neutral900,
  },
  searchButton: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    minWidth: 70,
    alignItems: 'center',
  },
  searchButtonLabel: {
    ...typography.buttonLabel,
  },
  listContent: {
    paddingTop: 4,
    paddingBottom: 24,
  },
  errorBanner: {
    ...layout.errorBanner,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  errorText: {
    ...typography.errorText,
    flex: 1,
  },
  retryLink: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 13,
    marginLeft: 12,
  },
});
