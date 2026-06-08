import React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import type { RootStackParamList } from '../../navigation/types';
import { Screen } from '../../shared/ui/layout/Screen';
import { AppHeader } from '../../shared/ui/components/AppHeader';
import { AppText } from '../../shared/ui/components/AppText';
import { HeroCard } from '../../shared/ui/components/HeroCard';
import { InfoRow } from '../../shared/ui/components/InfoRow';
import { useAppState, roleLabels } from '../../shared/context/AppStateContext';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { role } = useAppState();

  return (
    <Screen>
      <AppHeader title="Profile" subtitle="Account, company, security and language." />
      <HeroCard className="mb-4 flex-row items-center gap-4">
        <View className="h-16 w-16 items-center justify-center rounded-3xl bg-cyan-700">
          <Ionicons name="person" size={28} color="#FFFFFF" />
        </View>
        <View className="flex-1">
          <AppText variant="subtitle">Ismael Mayar</AppText>
          <AppText variant="caption" className="mt-1">{roleLabels[role]} • KarwanHub Demo</AppText>
        </View>
        <Pressable className="rounded-2xl bg-green-100 px-3 py-2">
          <AppText variant="caption" className="font-bold text-green-800">Verified</AppText>
        </Pressable>
      </HeroCard>
      <View className="gap-3">
        <InfoRow title="Company profile" subtitle="License, trade info, branches" icon="business-outline" onPress={() => {}} />
        <InfoRow title="Security" subtitle="PIN, biometric, device sessions" icon="lock-closed-outline" onPress={() => {}} tone="warning" />
        <InfoRow title="Settings" subtitle="Language, theme, notifications" icon="settings-outline" onPress={() => navigation.navigate('Settings')} />
        <InfoRow title="Help center" subtitle="Support tickets and disputes" icon="help-buoy-outline" onPress={() => {}} tone="success" />
      </View>
    </Screen>
  );
}
