import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors } from '@core/theme';
import { CreatePayInScreen } from '@features/payin/presentation/screens/CreatePayInScreen';
import { PayInHistoryScreen } from '@features/payin/presentation/screens/PayInHistoryScreen';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

function TabIcon({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text style={[styles.icon, focused && styles.iconFocused]}>{label}</Text>
  );
}

function CreateIcon({ focused }: { focused: boolean }) {
  return <TabIcon label="＋" focused={focused} />;
}

function HistoryIcon({ focused }: { focused: boolean }) {
  return <TabIcon label="☰" focused={focused} />;
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.neutral400,
        tabBarLabelStyle: styles.tabLabel,
      }}>
      <Tab.Screen
        name="Create"
        component={CreatePayInScreen}
        options={{ title: 'New PayIn', tabBarIcon: CreateIcon }}
      />
      <Tab.Screen
        name="History"
        component={PayInHistoryScreen}
        options={{ title: 'History', tabBarIcon: HistoryIcon }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.white,
    borderTopColor: colors.neutral200,
    borderTopWidth: 1,
    height: 60,
    paddingBottom: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  icon: {
    fontSize: 20,
    color: colors.neutral400,
  },
  iconFocused: {
    color: colors.primary,
  },
});
