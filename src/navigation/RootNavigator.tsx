import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '@core/theme';
import { PayInDetailScreen } from '@features/payin/presentation/screens/PayInDetailScreen';
import { TabNavigator } from './TabNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="PayInDetail"
        component={PayInDetailScreen}
        options={{
          title: 'Detail',
          headerBackTitle: '',
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.white },
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}
