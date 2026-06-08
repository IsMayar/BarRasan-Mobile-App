import React from "react";
import { Pressable, ScrollView, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { RootStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppText } from "../../shared/ui/components/AppText";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { HeroButton } from "../../shared/ui/components/HeroButton";
import { StatCard } from "../../shared/ui/components/StatCard";
import { InfoRow } from "../../shared/ui/components/InfoRow";
import { Badge } from "../../shared/ui/components/Badge";
import { shipments } from "../../shared/data/mockData";
import { roleLabels, useAppState } from "../../shared/context/AppStateContext";
import { tokens } from "../../theme/tokens";

type Navigation = NativeStackNavigationProp<RootStackParamList>;

const primaryColor = tokens.colors.primary.DEFAULT;
const textColor = tokens.colors.neutral.text;

export function HomeScreen() {
  const navigation = useNavigation<Navigation>();
  const { role } = useAppState();

  const activeShipment = shipments[0];

  const navigateToScan = () => {
    navigation.navigate("Main", { screen: "Scan" });
  };

  const navigateToNotifications = () => {
    navigation.navigate("Main", { screen: "Notifications" });
  };

  const quickActions = [
    {
      title: "New shipment",
      icon: "add-circle-outline" as const,
      variant: "primary" as const,
      onPress: () => navigation.navigate("CreateShipment"),
    },
    {
      title: "Cost calc",
      icon: "calculator-outline" as const,
      variant: "outline" as const,
      onPress: () => navigation.navigate("CostCalculator"),
    },
    {
      title: "QR scan",
      icon: "scan-outline" as const,
      variant: "outline" as const,
      onPress: navigateToScan,
    },
  ];

  return (
    <Screen>
      <AppHeader
        title="BarRasan"
        subtitle={`${roleLabels[role]} workspace`}
        rightSlot={
          <View className="flex-row">
            <Pressable
              onPress={navigateToScan}
              className="mr-2 h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"
            >
              <Ionicons name="scan-outline" size={20} color={textColor} />
            </Pressable>

            <Pressable
              onPress={() => navigation.navigate("Settings")}
              className="h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm"
            >
              <Ionicons name="settings-outline" size={20} color={textColor} />
            </Pressable>
          </View>
        }
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 28 }}
      >
        <Pressable
          onPress={() =>
            navigation.navigate("ShipmentDetails", { shipment: activeShipment })
          }
          className="overflow-hidden rounded-[28px] shadow-lg"
          style={{ backgroundColor: "#0F4C5C" }}
        >
          <View className="p-5">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 pr-3">
                <View className="mb-3 flex-row items-center">
                  <View className="mr-2 h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <AppText
                    variant="caption"
                    className="font-bold uppercase tracking-widest text-cyan-100"
                  >
                    Active operation
                  </AppText>
                </View>

                <AppText variant="title" className="text-white">
                  {activeShipment.title}
                </AppText>

                <AppText variant="body" className="mt-2 text-cyan-50">
                  {activeShipment.route}
                </AppText>
              </View>

              <Badge label="Customs" variant="warning" />
            </View>

            <View className="mt-6 rounded-3xl bg-white/10 p-4">
              <View className="flex-row items-center justify-between">
                <View>
                  <AppText variant="caption" className="text-cyan-100/80">
                    Current stage
                  </AppText>
                  <AppText variant="subtitle" className="mt-1 text-white">
                    Customs processing
                  </AppText>
                </View>

                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                  <Ionicons
                    name="trail-sign-outline"
                    size={22}
                    color="#FFFFFF"
                  />
                </View>
              </View>

              <View className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/15">
                <View
                  className="h-2.5 rounded-full bg-amber-400"
                  style={{ width: `${activeShipment.progress}%` }}
                />
              </View>

              <View className="mt-3 flex-row justify-between">
                <AppText
                  variant="caption"
                  className="font-semibold text-cyan-100"
                >
                  {activeShipment.progress}% completed
                </AppText>
                <AppText
                  variant="caption"
                  className="font-semibold text-cyan-100"
                >
                  ETA {activeShipment.eta}
                </AppText>
              </View>
            </View>
          </View>

          <View className="flex-row items-center justify-between border-t border-white/10 bg-black/10 px-5 py-4">
            <AppText
              variant="caption"
              className="font-semibold text-cyan-100/80"
            >
              {activeShipment.id}
            </AppText>

            <View className="flex-row items-center">
              <AppText variant="caption" className="mr-1 font-bold text-white">
                View details
              </AppText>
              <Ionicons name="arrow-forward" size={15} color="#FFFFFF" />
            </View>
          </View>
        </Pressable>

        <View className="mt-5 flex-row">
          <View className="mr-3 flex-1">
            <StatCard label="Active" value="18" icon="cube-outline" />
          </View>
          <View className="flex-1">
            <StatCard
              label="Delayed"
              value="3"
              icon="time-outline"
              tone="warning"
            />
          </View>
        </View>

        <View className="mt-3 flex-row">
          <View className="mr-3 flex-1">
            <StatCard
              label="Delivered"
              value="126"
              icon="checkmark-done-outline"
              tone="success"
            />
          </View>
          <View className="flex-1">
            <StatCard
              label="Disputes"
              value="2"
              icon="alert-circle-outline"
              tone="danger"
            />
          </View>
        </View>

        <View className="mt-5 rounded-[26px] bg-white p-4 shadow-sm shadow-slate-200">
          <View className="mb-4 flex-row items-center justify-between px-1">
            <View>
              <AppText variant="subtitle">Quick actions</AppText>
              <AppText variant="caption" className="mt-1 text-slate-500">
                Start common operations faster
              </AppText>
            </View>

            <View className="h-10 w-10 items-center justify-center rounded-2xl bg-cyan-50">
              <Ionicons name="flash-outline" size={19} color={primaryColor} />
            </View>
          </View>

          <View className="flex-row">
            {quickActions.map((action, index) => (
              <View
                key={action.title}
                className="flex-1"
                style={{
                  marginRight: index === quickActions.length - 1 ? 0 : 8,
                }}
              >
                <HeroButton
                  title={action.title}
                  icon={action.icon}
                  variant={action.variant}
                  onPress={action.onPress}
                />
              </View>
            ))}
          </View>
        </View>

        <View className="mt-5">
          <View className="mb-3 flex-row items-center justify-between px-1">
            <View>
              <AppText variant="subtitle">Recent activity</AppText>
              <AppText variant="caption" className="mt-1 text-slate-500">
                Latest updates from your workspace
              </AppText>
            </View>

            <Pressable
              onPress={navigateToNotifications}
              className="rounded-full bg-cyan-50 px-3 py-2"
            >
              <AppText variant="caption" className="font-bold text-cyan-700">
                See all
              </AppText>
            </Pressable>
          </View>

          <View>
            <View className="mb-3">
              <InfoRow
                title="Driver needs approval"
                subtitle="KH-24019 reached Islam Qala border."
                icon="car-outline"
                tone="warning"
                onPress={() =>
                  navigation.navigate("DriverTrip", { shipment: shipments[1] })
                }
              />
            </View>

            <View className="mb-3">
              <InfoRow
                title="Warehouse receiving"
                subtitle="Prepare QR scan and quantity check."
                icon="file-tray-stacked-outline"
                tone="primary"
                onPress={() => navigation.navigate("WarehouseReceive")}
              />
            </View>

            <InfoRow
              title="Open shipment details"
              subtitle={activeShipment.id}
              icon="map-outline"
              tone="success"
              onPress={() =>
                navigation.navigate("ShipmentDetails", {
                  shipment: activeShipment,
                })
              }
            />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
