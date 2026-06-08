import React from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import { Badge } from "../../shared/ui/components/Badge";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { notifications } from "../../shared/data/mockData";

const toneVariant = {
  success: "success",
  warning: "warning",
  info: "info",
} as const;

export function NotificationsScreen() {
  return (
    <Screen>
      <AppHeader
        title="Notifications"
        subtitle="Important shipment, driver and warehouse updates."
        divider={false}
        rightSlot={
          <View className="h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm">
            <Ionicons name="notifications-outline" size={20} color="#0F172A" />
          </View>
        }
      />

      <HeroCard className="mb-4 bg-cyan-50">
        <View className="flex-row items-center justify-between">
          <View>
            <AppText variant="subtitle" className="text-cyan-900">
              Today
            </AppText>
            <AppText variant="caption" className="mt-1 text-cyan-700">
              3 new operational updates
            </AppText>
          </View>
          <Badge label="Live" variant="info" />
        </View>
      </HeroCard>

      <View>
        {notifications.map((item) => (
          <View key={item.id} className="mb-3">
            <InfoRow
              title={item.title}
              subtitle={item.text}
              icon={item.tone === "success" ? "checkmark-circle-outline" : item.tone === "warning" ? "warning-outline" : "information-circle-outline"}
              tone={item.tone}
              value={toneVariant[item.tone].toUpperCase()}
            />
          </View>
        ))}
      </View>
    </Screen>
  );
}
