import React from "react";
import { View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { Badge } from "../../shared/ui/components/Badge";
import { timeline } from "../../shared/data/mockData";

export function ShipmentDetailsScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, "ShipmentDetails">) {
  const { shipment } = route.params;

  return (
    <Screen>
      <AppHeader title={shipment.id} subtitle={shipment.title} onBack={() => navigation.goBack()} divider={false} />

      <HeroCard>
        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-3">
            <AppText variant="subtitle">{shipment.origin}</AppText>
            <AppText variant="caption" className="my-2">
              to
            </AppText>
            <AppText variant="subtitle">{shipment.destination}</AppText>
          </View>
          <Badge label={`ETA ${shipment.eta}`} variant="info" />
        </View>

        <View className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <View className="h-3 rounded-full bg-cyan-700" style={{ width: `${shipment.progress}%` }} />
        </View>
        <AppText variant="caption" className="mt-3">
          {shipment.route}
        </AppText>
      </HeroCard>

      <View className="mt-4">
        <View className="mb-3">
          <InfoRow title="Driver" subtitle={shipment.driver} value={shipment.vehicle} icon="car-outline" tone="warning" />
        </View>
        <View className="mb-3">
          <InfoRow title="Buyer" subtitle={shipment.buyer} value={shipment.value} icon="bag-check-outline" tone="success" />
        </View>
        <InfoRow title="Cargo" subtitle={shipment.items} icon="cube-outline" tone="primary" />
      </View>

      <HeroCard className="mt-4">
        <AppText variant="subtitle">Shipment timeline</AppText>
        <View className="mt-4">
          {timeline.map((item, index) => (
            <View key={item.title} className="flex-row">
              <View className="items-center">
                <View className={`h-5 w-5 items-center justify-center rounded-full ${item.done ? "bg-cyan-700" : "bg-slate-300"}`}>
                  {item.done ? <Ionicons name="checkmark" size={12} color="#FFFFFF" /> : null}
                </View>
                {index !== timeline.length - 1 ? <View className="h-10 w-0.5 bg-slate-200" /> : null}
              </View>
              <View className="ml-3 flex-1 pb-4">
                <AppText variant="label">{item.title}</AppText>
                <AppText variant="caption" className="mt-1">
                  {item.time}
                </AppText>
              </View>
            </View>
          ))}
        </View>
      </HeroCard>
    </Screen>
  );
}
