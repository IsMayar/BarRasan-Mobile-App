import React from "react";
import { Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { Badge } from "../../shared/ui/components/Badge";
import { roleLabels, useAppState } from "../../shared/context/AppStateContext";
import { tokens } from "../../theme/tokens";

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { role } = useAppState();

  return (
    <Screen>
      <AppHeader title="Profile" subtitle="Account, company, security and language." divider={false} />

      <HeroCard className="mb-4">
        <View className="flex-row items-center">
          <View
            className="mr-4 h-16 w-16 items-center justify-center rounded-3xl"
            style={{ backgroundColor: tokens.colors.primary.DEFAULT }}
          >
            <Ionicons name="person" size={28} color="#FFFFFF" />
          </View>
          <View className="flex-1">
            <AppText variant="subtitle">Ismael Mayar</AppText>
            <AppText variant="caption" className="mt-1">
              {roleLabels[role]} • BarRasan Demo
            </AppText>
          </View>
          <Badge label="Verified" variant="success" />
        </View>
      </HeroCard>

      <View>
        <View className="mb-3">
          <InfoRow title="Company profile" subtitle="License, trade info, branches" icon="business-outline" onPress={() => {}} />
        </View>
        <View className="mb-3">
          <InfoRow title="Security" subtitle="PIN, biometric, device sessions" icon="lock-closed-outline" onPress={() => {}} tone="warning" />
        </View>
        <View className="mb-3">
          <InfoRow title="Settings" subtitle="Language, theme, notifications" icon="settings-outline" onPress={() => navigation.navigate("Settings")} />
        </View>
        <InfoRow title="Help center" subtitle="Support tickets and disputes" icon="help-buoy-outline" onPress={() => {}} tone="success" />
      </View>

      <Pressable className="mt-5 items-center rounded-2xl bg-slate-100 py-4">
        <AppText variant="caption" className="font-semibold text-slate-500">
          BarRasan v1.0.0 • Demo UI
        </AppText>
      </Pressable>
    </Screen>
  );
}
