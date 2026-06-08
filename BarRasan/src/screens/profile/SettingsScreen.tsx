import React from "react";
import { View } from "react-native";
import { CommonActions, useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { AppText } from "../../shared/ui/components/AppText";
import { useAppState } from "../../shared/context/AppStateContext";

export function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { language, setLanguage } = useAppState();

  return (
    <Screen>
      <AppHeader
        title="Settings"
        subtitle="Simple controls for the demo app."
        onBack={() => navigation.goBack()}
        divider={false}
      />

      <View>
        <View className="mb-3">
          <InfoRow title="Current language" subtitle="English, Dari and Pashto-ready" value={language.toUpperCase()} icon="language-outline" />
        </View>
        <View className="mb-3">
          <InfoRow title="Theme" subtitle="Senior-level light theme" value="Light" icon="contrast-outline" />
        </View>
        <InfoRow title="Offline mode" subtitle="Driver updates are queued locally" value="Enabled" icon="cloud-offline-outline" tone="success" />
      </View>

      <HeroCard className="mt-5">
        <AppText variant="subtitle">Language</AppText>
        <AppText variant="caption" className="mt-1 text-slate-500">
          Choose the preview language for the UI shell.
        </AppText>

        <View className="mt-4 flex-row">
          <View className="mr-3 flex-1">
            <HeroButton title="English" variant={language === "en" ? "primary" : "outline"} onPress={() => setLanguage("en")} />
          </View>
          <View className="mr-3 flex-1">
            <HeroButton title="Dari" variant={language === "fa" ? "primary" : "outline"} onPress={() => setLanguage("fa")} />
          </View>
          <View className="flex-1">
            <HeroButton title="Pashto" variant={language === "ps" ? "primary" : "outline"} onPress={() => setLanguage("ps")} />
          </View>
        </View>
      </HeroCard>

      <View className="mt-5">
        <HeroButton
          title="Switch role"
          variant="secondary"
          full
          onPress={() => navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: "Auth" }] }))}
        />
      </View>
    </Screen>
  );
}
