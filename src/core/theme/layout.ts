import { Platform, ViewStyle } from 'react-native';
import { colors } from './colors';

export const layout = {
  container: {
    flex: 1,
    backgroundColor: colors.background,
  } as ViewStyle,

  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  } as ViewStyle,

  errorBanner: {
    backgroundColor: colors.errorLight,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
    borderRadius: 8,
    padding: 12,
  } as ViewStyle,

  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    alignItems: 'center',
  } as ViewStyle,

  inputBase: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.neutral300,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 13 : 10,
  } as ViewStyle,
};
