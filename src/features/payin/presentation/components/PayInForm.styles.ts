import { Platform, StyleSheet } from 'react-native';
import { colors, layout, typography } from '@core/theme';

export const formStyles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    padding: 20,
    gap: 4,
    paddingBottom: 40,
  },
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.neutral700,
    marginBottom: 6,
    letterSpacing: 0.1,
  },
  input: {
    ...layout.inputBase,
    fontSize: 15,
    color: colors.neutral900,
  },
  inputMultiline: {
    minHeight: 72,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  inputError: {
    borderColor: colors.error,
  },
  errorText: {
    ...typography.errorText,
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  submitDisabled: {
    opacity: 0.7,
  },
  submitLabel: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export const selectorStyles = StyleSheet.create({
  trigger: {
    ...layout.inputBase,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  triggerError: {
    borderColor: colors.error,
  },
  triggerValue: {
    fontSize: 15,
    color: colors.neutral900,
    fontWeight: '500',
  },
  chevron: {
    fontSize: 20,
    color: colors.neutral400,
    transform: [{ rotate: '90deg' }],
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
    overflow: 'hidden',
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral200,
  },
  sheetTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.neutral900,
  },
  closeButton: {
    fontSize: 16,
    color: colors.neutral400,
    paddingLeft: 12,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral100,
  },
  optionSelected: {
    backgroundColor: colors.primaryLight,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.neutral900,
    flex: 1,
  },
  optionLabelSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
});
