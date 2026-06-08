import React, { useEffect, useRef } from "react";
import { Animated, Pressable, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppText } from "../../shared/ui/components/AppText";
import { HeroButton } from "../../shared/ui/components/HeroButton";

const FEATURES = [
  {
    icon: "trail-sign-outline" as const,
    title: "Live tracking",
    description: "Customs, warehouse, driver, delivery — all in real time.",
    bg: "bg-cyan-50",
    text: "text-cyan-900",
    caption: "text-cyan-700",
    iconColor: "#0E7490",
  },
  {
    icon: "cloud-offline-outline" as const,
    title: "Offline ready",
    description: "Save updates when roads have weak internet.",
    bg: "bg-amber-50",
    text: "text-amber-900",
    caption: "text-amber-700",
    iconColor: "#B45309",
  },
  {
    icon: "shield-checkmark-outline" as const,
    title: "Secure & local",
    description: "Built for Afghan trade regulations and data sovereignty.",
    bg: "bg-emerald-50",
    text: "text-emerald-900",
    caption: "text-emerald-700",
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
      <Animated.View
        className="flex-1"
        style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}
      >
        <View className="flex-1 justify-center">
          <View className="mb-6 items-center">
            <View className="mb-5 h-20 w-20 items-center justify-center rounded-[24px] bg-cyan-700 shadow-lg">
              <Ionicons name="trail-sign-outline" size={40} color="#FFFFFF" />
            </View>

            <AppText variant="hero" className="tracking-tight">
              BarRasan
            </AppText>

            <AppText
              variant="body"
              className="mt-3 max-w-[290px] text-center leading-relaxed text-slate-500"
            >
              From border to buyer — senior-level logistics for Afghan trade.
            </AppText>
          </View>

          <View className="mt-8 px-2">
            {FEATURES.map((feature) => (
              <View
                key={feature.title}
                className={`mb-3 flex-row items-center rounded-2xl ${feature.bg} p-4`}
              >
                <View className="mr-4 h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm">
                  <Ionicons
                    name={feature.icon}
                    size={22}
                    color={feature.iconColor}
                  />
                </View>

                <View className="flex-1">
                  <AppText variant="subtitle" className={feature.text}>
                    {feature.title}
                  </AppText>

                  <AppText
                    variant="caption"
                    className={`mt-1 ${feature.caption}`}
                  >
                    {feature.description}
                  </AppText>
                </View>

                <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
              </View>
            ))}
          </View>
        </View>

        <View className="pb-4">
          <HeroButton
            title="Get started"
            icon="arrow-forward"
            full
            onPress={() => navigation.navigate("Login")}
          />

          <Pressable
            onPress={() => navigation.navigate("RoleSelection")}
            className="items-center py-3"
          >
            <AppText variant="body" className="font-semibold text-cyan-700">
              Explore roles →
            </AppText>
          </Pressable>
        </View>
      </Animated.View>
    </Screen>
  );
}
