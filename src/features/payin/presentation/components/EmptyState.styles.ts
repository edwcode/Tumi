import { StyleSheet } from 'react-native';
import { colors, layout, typography } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 8,
  },
  icon: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.neutral900,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.bodySecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    ...layout.primaryButton,
    marginTop: 16,
  },
  buttonLabel: {
    ...typography.buttonLabel,
  },
});
