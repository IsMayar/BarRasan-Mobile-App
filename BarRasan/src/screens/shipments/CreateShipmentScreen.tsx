import React from "react";
import { View } from "react-native";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { TextField } from "../../shared/ui/components/TextField";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { AppText } from "../../shared/ui/components/AppText";
import { InfoRow } from "../../shared/ui/components/InfoRow";

export function CreateShipmentScreen() {
  return (
    <Screen>
      <AppHeader
        title="Create shipment"
        subtitle="A clean importer flow for new cargo operations."
      />
      <HeroCard className="gap-4">
        <TextField
          label="Shipment title"
          placeholder="Mobile accessories shipment"
        />
        <TextField label="Origin" placeholder="Yiwu, China" />
        <TextField label="Destination" placeholder="Mandawi, Kabul" />
        <TextField label="Route" placeholder="Hairatan → Mazar → Kabul" />
        <TextField
          label="Items"
          placeholder="84 cartons • chargers, cables, cases"
        />
      </HeroCard>

      <View className="mt-4 gap-3">
        <InfoRow
          title="Documents"
          subtitle="Invoice, packing list, customs files"
          icon="document-attach-outline"
          tone="primary"
        />
        <InfoRow
          title="Assign driver"
          subtitle="Select driver and vehicle after saving"
          icon="car-outline"
          tone="warning"
        />
        <InfoRow
          title="Buyer details"
          subtitle="Add receiver and confirmation phone"
          icon="person-outline"
          tone="success"
        />
      </View>

      <View className="mt-5 rounded-3xl bg-slate-100 p-4">
        <AppText variant="caption">
          This is UI-only. Later we connect this form to POST /shipments with
          React Hook Form + Zod + RTK Query.
        </AppText>
      </View>
      <View className="mt-5">
        <HeroButton title="Save draft shipment" full onPress={() => {}} />
      </View>
    </Screen>
  );
}
