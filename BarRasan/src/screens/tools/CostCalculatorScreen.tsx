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

export function CostCalculatorScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <Screen>
      <AppHeader
        title="Landed cost"
        subtitle="Estimate real product cost after freight, customs and local delivery."
        onBack={() => navigation.goBack()}
        divider={false}
      />

      <HeroCard>
        <View className="mb-4">
          <TextField label="Product cost" placeholder="8000" keyboardType="numeric" />
        </View>
        <View className="mb-4">
          <TextField label="Freight cost" placeholder="750" keyboardType="numeric" />
        </View>
        <View className="mb-4">
          <TextField label="Customs / Gomrok" placeholder="420" keyboardType="numeric" />
        </View>
        <View className="mb-4">
          <TextField label="Warehouse + local delivery" placeholder="180" keyboardType="numeric" />
        </View>
        <View className="mb-5">
          <TextField label="Quantity" placeholder="500" keyboardType="numeric" />
        </View>
        <HeroButton title="Calculate" icon="calculator-outline" full onPress={() => {}} />
      </HeroCard>

      <View className="mt-4 rounded-[28px] bg-cyan-800 p-5">
        <AppText variant="caption" className="font-bold uppercase tracking-widest text-cyan-100">
          Estimated result
        </AppText>
        <AppText variant="title" className="mt-2 text-white">
          $18.70 per item
        </AppText>
        <AppText variant="body" className="mt-2 text-cyan-50">
          Suggested wholesale price: $22.50 with around 20% margin.
        </AppText>
      </View>
    </Screen>
  );
}
