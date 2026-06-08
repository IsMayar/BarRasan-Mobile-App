import React from 'react';
import { View } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/types';
import { Screen } from '../../shared/ui/layout/Screen';
import { AppHeader } from '../../shared/ui/components/AppHeader';
import { InfoRow } from '../../shared/ui/components/InfoRow';
import { HeroButton } from '../../shared/ui/components/HeroButton';
import { useAppState } from '../../shared/context/AppStateContext';

export function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { language, setLanguage } = useAppState();

  return (
    <Screen>
      <AppHeader title="Settings" subtitle="Simple controls for the demo app." showBack />
      <View className="gap-3">
        <InfoRow title="Current language" subtitle="English, Dari and Pashto-ready" value={language.toUpperCase()} icon="language-outline" />
        <InfoRow title="Theme" subtitle="Senior-level light theme" value="Light" icon="contrast-outline" />
        <InfoRow title="Offline mode" subtitle="Driver updates are queued locally" value="Enabled" icon="cloud-offline-outline" tone="success" />
      </View>
      <View className="mt-5 flex-row gap-3">
        <HeroButton title="English" variant="outline" onPress={() => setLanguage('en')} />
        <HeroButton title="Dari" variant="outline" onPress={() => setLanguage('fa')} />
        <HeroButton title="Pashto" variant="outline" onPress={() => setLanguage('ps')} />
      </View>
      <View className="mt-5">
        <HeroButton
          title="Switch role"
          variant="secondary"
          full
          onPress={() => navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Auth' }] }))}
        />
      </View>
    </Screen>
  );
}
