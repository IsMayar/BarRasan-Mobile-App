import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { AppText } from "../../shared/ui/components/AppText";
import { Badge } from "../../shared/ui/components/Badge";
import type { Shipment } from "../../shared/data/mockData";

const statusLabel: Record<Shipment["status"], string> = {
  created: "Created",
  picked_up: "Picked up",
  at_border: "At border",
  customs: "Customs",
  warehouse: "Warehouse",
  out_for_delivery: "Delivery",
  delivered: "Delivered",
  delayed: "Delayed",
};

const statusVariant: Record<Shipment["status"], "success" | "warning" | "info" | "danger" | "neutral"> = {
  created: "neutral",
  picked_up: "info",
  at_border: "warning",
  customs: "warning",
  warehouse: "info",
  out_for_delivery: "info",
  delivered: "success",
  delayed: "danger",
};

export function ShipmentCard({ shipment, onPress }: { shipment: Shipment; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm active:opacity-90">
      <View className="flex-row items-start justify-between">
        <View className="flex-1 pr-3">
          <AppText variant="subtitle">{shipment.title}</AppText>
          <AppText variant="caption" className="mt-1">
            {shipment.id} • {shipment.items}
          </AppText>
        </View>
        <Badge label={statusLabel[shipment.status]} variant={statusVariant[shipment.status]} />
      </View>

      <View className="my-4 h-2 overflow-hidden rounded-full bg-slate-100">
        <View className="h-2 rounded-full bg-cyan-700" style={{ width: `${shipment.progress}%` }} />
      </View>

      <View className="flex-row items-center">
        <Ionicons name="location-outline" size={16} color="#64748B" />
        <AppText variant="caption" className="ml-2 flex-1">
          {shipment.origin} → {shipment.destination}
        </AppText>
        <AppText variant="caption" className="font-bold text-slate-900">
          {shipment.eta}
        </AppText>
      </View>
    </Pressable>
  );
}
