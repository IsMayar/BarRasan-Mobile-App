import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { shipments } from "../../shared/data/mockData";
import { ShipmentCard } from "./ShipmentCard";

export function ShipmentListScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <AppHeader
        title="Shipments"
        subtitle="Track import, border, warehouse and delivery operations."
      />
      <HeroButton
        title="Create shipment"
        icon="add"
        full
        onPress={() => navigation.navigate("CreateShipment")}
      />
      <View className="mt-4 gap-3">
        {shipments.map((shipment) => (
          <ShipmentCard
            key={shipment.id}
            shipment={shipment}
            onPress={() => navigation.navigate("ShipmentDetails", { shipment })}
          />
        ))}
      </View>
    </Screen>
  );
}
