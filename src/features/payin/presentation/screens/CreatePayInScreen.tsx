import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCreatePayIn } from '@features/payin/presentation/hooks/useCreatePayIn';
import { PayInForm } from '@features/payin/presentation/components/PayInForm';
import { styles } from './CreatePayInScreen.styles';
import type { CreateScreenProps } from '@navigation/types';

export function CreatePayInScreen({ navigation }: CreateScreenProps) {
  const { isCreating, createError, handleSubmit } = useCreatePayIn(navigation);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>New PayIn</Text>
        <Text style={styles.subtitle}>Create an incoming payment transaction</Text>
      </View>

      {createError ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorBannerText}>{createError}</Text>
        </View>
      ) : null}

      <PayInForm onSubmit={handleSubmit} isSubmitting={isCreating} />
    </SafeAreaView>
  );
}
