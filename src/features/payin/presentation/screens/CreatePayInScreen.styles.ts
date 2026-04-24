import { StyleSheet } from 'react-native';
import { layout, typography } from '@core/theme';

export const styles = StyleSheet.create({
  container: {
    ...layout.container,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
  },
  title: {
    ...typography.screenTitle,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginTop: 2,
  },
  errorBanner: {
    ...layout.errorBanner,
    marginHorizontal: 20,
    marginBottom: 8,
  },
  errorBannerText: {
    ...typography.errorText,
    fontWeight: '500',
  },
});
