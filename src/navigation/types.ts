import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps } from '@react-navigation/native';

export type RootStackParamList = {
  Tabs: undefined;
  PayInDetail: { id: string };
};

export type TabParamList = {
  Create: undefined;
  History: undefined;
};

export type PayInDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'PayInDetail'
>;

export type CreateScreenProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Create'>,
  NativeStackScreenProps<RootStackParamList>
>;

export type HistoryScreenProps = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'History'>,
  NativeStackScreenProps<RootStackParamList>
>;
