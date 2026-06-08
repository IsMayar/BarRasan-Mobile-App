import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { TextField } from "../../shared/ui/components/TextField";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { AppText } from "../../shared/ui/components/AppText";
import { InfoRow } from "../../shared/ui/components/InfoRow";

export function CreateShipmentScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <AppHeader title="Create shipment" subtitle="A clean importer flow for new cargo operations." onBack={() => navigation.goBack()} divider={false} />

      <HeroCard>
        <View className="mb-4">
          <TextField label="Shipment title" placeholder="Mobile accessories shipment" />
        </View>
        <View className="mb-4">
          <TextField label="Origin" placeholder="Yiwu, China" />
        </View>
        <View className="mb-4">
          <TextField label="Destination" placeholder="Mandawi, Kabul" />
        </View>
        <View className="mb-4">
          <TextField label="Route" placeholder="Hairatan → Mazar → Kabul" />
        </View>
        <TextField label="Items" placeholder="84 cartons • chargers, cables, cases" />
      </HeroCard>

      <View className="mt-4">
        <View className="mb-3">
          <InfoRow title="Documents" subtitle="Invoice, packing list, customs files" icon="document-attach-outline" tone="primary" />
        </View>
        <View className="mb-3">
          <InfoRow title="Assign driver" subtitle="Select driver and vehicle after saving" icon="car-outline" tone="warning" />
        </View>
        <InfoRow title="Buyer details" subtitle="Add receiver and confirmation phone" icon="person-outline" tone="success" />
      </View>

      <HeroCard className="mt-5 bg-slate-100">
        <AppText variant="caption" className="leading-5">
          This is UI-only. Later we connect this form to POST /shipments with React Hook Form, Zod and RTK Query.
        </AppText>
      </HeroCard>

      <View className="mt-5">
        <HeroButton title="Save draft shipment" icon="save-outline" full onPress={() => {}} />
      </View>
    </Screen>
  );
}
