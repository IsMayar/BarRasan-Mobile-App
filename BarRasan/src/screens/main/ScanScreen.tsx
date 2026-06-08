import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { InfoRow } from "../../shared/ui/components/InfoRow";

const SCAN_TYPES = [
  {
    title: "Shipment QR",
    subtitle: "Open shipment details, timeline and documents.",
    icon: "cube-outline" as const,
    tone: "primary" as const,
  },
  {
    title: "Warehouse receiving",
    subtitle: "Scan cartons and confirm received quantities.",
    icon: "file-tray-stacked-outline" as const,
    tone: "success" as const,
  },
  {
    title: "Proof of delivery",
    subtitle: "Confirm buyer handover and final status.",
    icon: "checkmark-done-outline" as const,
    tone: "warning" as const,
  },
];

export function ScanScreen() {
  return (
    <Screen>
      <AppHeader title="QR scan" subtitle="Scan shipment, warehouse and delivery codes." divider={false} />

      <View className="overflow-hidden rounded-[32px] bg-slate-900">
        <View className="items-center px-6 py-8">
          <View className="h-56 w-56 items-center justify-center rounded-[34px] border-2 border-dashed border-cyan-300 bg-slate-800">
            <View className="h-28 w-28 items-center justify-center rounded-[28px] bg-cyan-700">
              <Ionicons name="scan-outline" size={52} color="#FFFFFF" />
            </View>
          </View>

          <AppText variant="title" className="mt-6 text-center text-white">
            Ready to scan
          </AppText>
          <AppText variant="body" className="mt-2 text-center text-slate-300">
            Use camera scanning or enter a shipment code manually.
          </AppText>
        </View>

        <View className="border-t border-slate-700 px-6 py-4">
          <HeroButton title="Open camera" icon="camera-outline" full onPress={() => {}} />
        </View>
      </View>

      <View className="mt-5">
        <AppText variant="subtitle" className="mb-3 px-1">
          What to scan
        </AppText>
        {SCAN_TYPES.map((item) => (
          <View key={item.title} className="mb-3">
            <InfoRow title={item.title} subtitle={item.subtitle} icon={item.icon} tone={item.tone} />
          </View>
        ))}
      </View>

      <HeroCard className="mt-2">
        <Pressable className="flex-row items-center justify-center rounded-2xl border border-dashed border-slate-300 py-4">
          <Ionicons name="keypad-outline" size={18} color="#94A3B8" />
          <AppText variant="body" className="ml-2 font-medium text-slate-500">
            Enter code manually
          </AppText>
        </Pressable>
      </HeroCard>
    </Screen>
  );
}
