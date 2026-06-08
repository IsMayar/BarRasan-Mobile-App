import React from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { AppText } from "../../shared/ui/components/AppText";
import { Badge } from "../../shared/ui/components/Badge";

export function DriverTripScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, "DriverTrip">) {
  const { shipment } = route.params;

  return (
    <Screen>
      <AppHeader title="Driver trip" subtitle={shipment.id} onBack={() => navigation.goBack()} divider={false} />

      <HeroCard>
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <AppText variant="title">{shipment.route}</AppText>
            <AppText variant="body" className="mt-2">
              Current driver: {shipment.driver}
            </AppText>
          </View>
          <Badge label="On road" variant="info" />
        </View>

        <View className="mt-5 rounded-3xl bg-slate-100 p-5">
          <AppText variant="caption" className="font-bold uppercase tracking-widest text-slate-500">
            Offline sync queue
          </AppText>
          <AppText variant="subtitle" className="mt-2">
            2 updates ready to sync
          </AppText>
          <AppText variant="caption" className="mt-1 leading-5">
            Location and customs photo will upload when network returns.
          </AppText>
        </View>
      </HeroCard>

      <View className="mt-4">
        <View className="mb-3">
          <InfoRow title="Update status" subtitle="Picked up, at border, cleared, delivered" icon="swap-horizontal-outline" tone="primary" />
        </View>
        <View className="mb-3">
          <InfoRow title="Upload proof" subtitle="Photo, signature, invoice, GPS timestamp" icon="cloud-upload-outline" tone="success" />
        </View>
        <InfoRow title="Report problem" subtitle="Delay, damage, road closure, security issue" icon="warning-outline" tone="danger" />
      </View>

      <View className="mt-5">
        <View className="mb-3">
          <HeroButton title="Mark reached border" icon="navigate-outline" full onPress={() => {}} />
        </View>
        <HeroButton title="Call dispatcher" icon="call-outline" variant="outline" full onPress={() => {}} />
      </View>
    </Screen>
  );
}
