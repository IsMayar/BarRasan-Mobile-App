import React from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { AppText } from "../../shared/ui/components/AppText";

export function WarehouseReceiveScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <AppHeader title="Receive goods" subtitle="Warehouse QR and quantity workflow." onBack={() => navigation.goBack()} divider={false} />

      <HeroCard className="items-center">
        <View className="h-40 w-40 items-center justify-center rounded-[32px] border-2 border-dashed border-cyan-700 bg-cyan-50">
          <AppText variant="title" className="text-cyan-900">
            QR
          </AppText>
          <AppText variant="caption">Scan shipment</AppText>
        </View>
        <View className="mt-5 w-full">
          <HeroButton title="Start scan" icon="scan-outline" full onPress={() => {}} />
        </View>
      </HeroCard>

      <View className="mt-4">
        <View className="mb-3">
          <InfoRow title="Expected quantity" subtitle="84 cartons" value="0 scanned" icon="cube-outline" tone="primary" />
        </View>
        <View className="mb-3">
          <InfoRow title="Damage report" subtitle="No damage reported yet" icon="shield-checkmark-outline" tone="success" />
        </View>
        <InfoRow title="Storage zone" subtitle="Assign shelf or bay" value="A-12" icon="file-tray-stacked-outline" tone="warning" />
      </View>
    </Screen>
  );
}
