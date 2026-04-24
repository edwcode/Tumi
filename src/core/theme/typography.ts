import { TextStyle } from 'react-native';
import { colors } from './colors';

export const typography = {
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.neutral900,
  } as TextStyle,

  caption: {
    fontSize: 13,
    color: colors.neutral600,
  } as TextStyle,

  errorText: {
    fontSize: 13,
    color: colors.error,
  } as TextStyle,

  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: colors.neutral400,
  } as TextStyle,

  bodySecondary: {
    fontSize: 14,
    color: colors.neutral600,
  } as TextStyle,

  buttonLabel: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  } as TextStyle,
};
