import React, { useEffect, useRef } from "react";
import { Animated, Pressable, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { Text } from "../../shared/ui/components/Text";
import { Button } from "../../shared/ui/components/Button";
import { HeroCard } from "../../shared/ui/components/HeroCard";
import { tokens } from "../../theme/tokens";

const FEATURES = [
  {
    icon: "trail-sign-outline" as const,
    title: "Live tracking",
    description: "Customs, warehouse, driver, delivery — all in real time.",
    cardClassName: "bg-cyan-50",
    titleColor: "primary" as const,
    descriptionClassName: "text-cyan-700",
    iconColor: "#0E7490",
  },
  {
    icon: "cloud-offline-outline" as const,
    title: "Offline ready",
    description: "Save updates when roads have weak internet.",
    cardClassName: "bg-amber-50",
    titleClassName: "text-amber-900",
    descriptionClassName: "text-amber-700",
    iconColor: "#B45309",
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Secure & local",
    description: "Built for Afghan trade regulations and daily operations.",
    cardClassName: "bg-emerald-50",
    titleClassName: "text-emerald-900",
    descriptionClassName: "text-emerald-700",
    iconColor: "#047857",
  },
];

export function WelcomeScreen({
  navigation,
}: NativeStackScreenProps<AuthStackParamList, "Welcome">) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <Screen scroll={false}>
      <AppHeader
        variant="auth"
        divider={false}
        safeArea={false}
        title="BarRasan"
        subtitle="Afghan trade and logistics workspace"
        logo={
          <View
            className="mb-4 h-20 w-20 items-center justify-center rounded-[24px] shadow-lg"
            style={{ backgroundColor: tokens.colors.primary.dark }}
          >
            <Ionicons name="trail-sign-outline" size={40} color="#FFFFFF" />
          </View>
        }
      />

      <Animated.View
        className="flex-1"
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        <View className="flex-1 justify-center">
          <View className="mb-7 items-center px-4">
            <Text variant="headline" className="text-center tracking-tight">
              From border to buyer
            </Text>

            <Text
              variant="body"
              color="muted"
              className="mt-3 max-w-[310px] text-center leading-6"
            >
              Smart shipment tracking, customs updates, warehouse operations,
              and delivery visibility for Afghan trade.
            </Text>
          </View>

          <View className="px-1">
            {FEATURES.map((feature) => (
              <HeroCard
                key={feature.title}
                className={`mb-3 ${feature.cardClassName}`}
              >
                <View className="flex-row items-center">
                  <View className="mr-4 h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Ionicons
                      name={feature.icon}
                      size={22}
                      color={feature.iconColor}
                    />
                  </View>

                  <View className="flex-1">
                    <Text
                      variant="title"
                      color={feature.titleColor ?? "text"}
                      className={feature.titleClassName}
                    >
                      {feature.title}
                    </Text>

                    <Text
                      variant="caption"
                      className={`mt-1 leading-5 ${feature.descriptionClassName}`}
                    >
                      {feature.description}
                    </Text>
                  </View>

                  <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
                </View>
              </HeroCard>
            ))}
          </View>
        </View>

        <View className="pb-4 pt-4">
          <Button
            label="  Explore roles →"
            size="lg"
            fullWidth
            variant="link"
            rightIcon={
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            }
            onPress={() => navigation.navigate("RoleSelection")}
          />

          <Button
            label="Get started"
            size="lg"
            fullWidth
            rightIcon={
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            }
            onPress={() => navigation.navigate("Login")}
          />
        </View>
      </Animated.View>
    </Screen>
  );
}
