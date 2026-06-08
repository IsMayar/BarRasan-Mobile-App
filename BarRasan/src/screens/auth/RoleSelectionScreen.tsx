import React from "react";
import { View } from "react-native";
import { CommonActions } from "@react-navigation/native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { Banner } from "../../shared/ui/components/Banner";
import { Card } from "../../shared/ui/components/Card";
import { ListItem } from "../../shared/ui/components/ListItem";
import { Text } from "../../shared/ui/components/Text";
import {
  roleLabels,
  type UserRole,
  useAppState,
} from "../../shared/context/AppStateContext";
import { roleDescriptions } from "../../shared/data/mockData";
import { tokens } from "../../theme/tokens";

type RoleConfig = {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBgClassName: string;
  label: string;
};

const roleConfig: Record<UserRole, RoleConfig> = {
  importer: {
    icon: "business-outline",
    iconColor: "#0E7490",
    iconBgClassName: "bg-cyan-50",
    label: "Trade owner",
  },
  driver: {
    icon: "car-outline",
    iconColor: "#D97706",
    iconBgClassName: "bg-amber-50",
    label: "Transport",
  },
  warehouse: {
    icon: "file-tray-stacked-outline",
    iconColor: "#7C3AED",
    iconBgClassName: "bg-violet-50",
    label: "Storage",
  },
  buyer: {
    icon: "bag-check-outline",
    iconColor: "#047857",
    iconBgClassName: "bg-emerald-50",
    label: "Receiver",
  },
  admin: {
    icon: "shield-checkmark-outline",
    iconColor: "#BE123C",
    iconBgClassName: "bg-rose-50",
    label: "Management",
  },
};

export function RoleSelectionScreen({
  navigation,
}: NativeStackScreenProps<AuthStackParamList, "RoleSelection">) {
  const { setRole } = useAppState();

  const selectRole = (role: UserRole) => {
    setRole(role);

    const parentNavigation = navigation.getParent();

    if (parentNavigation) {
      parentNavigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: "Main" }],
        }),
      );
      return;
    }

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: "Main" }],
      }),
    );
  };

  return (
    <Screen>
      <AppHeader
        title="Choose workspace"
        subtitle="Preview BarRasan by user role."
        divider={false}
        showBackButton
        onBack={() => navigation.goBack()}
      />

      <View className="mt-2">
        <Banner
          variant="info"
          text="Demo mode is enabled. In production, your workspace role will be assigned during onboarding and verified by the backend."
        />
      </View>

      <Card
        variant="elevated"
        className="mt-5"
        header={
          <View>
            <Text variant="title" className="text-text">
              Select how you want to explore
            </Text>
            <Text variant="caption" color="muted" className="mt-1 leading-5">
              Each role shows different tools, shipments, actions, and daily
              logistics workflows.
            </Text>
          </View>
        }
        contentClassName="px-0 py-0"
        footer={
          <View className="flex-row items-center">
            <View
              className="mr-2 h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: tokens.colors.primary.light }}
            >
              <Ionicons
                name="information-circle-outline"
                size={17}
                color={tokens.colors.primary.DEFAULT}
              />
            </View>

            <Text variant="caption" color="muted" className="flex-1 leading-5">
              You can switch roles later from settings in this demo app.
            </Text>
          </View>
        }
      >
        {(Object.keys(roleLabels) as UserRole[]).map((role, index, roles) => {
          const config = roleConfig[role];

          return (
            <ListItem
              key={role}
              title={roleLabels[role]}
              subtitle={roleDescriptions[role]}
              showDivider={index !== roles.length - 1}
              onPress={() => selectRole(role)}
              icon={
                <Ionicons
                  name={config.icon}
                  size={22}
                  color={config.iconColor}
                />
              }
              iconContainerClassName={config.iconBgClassName}
              right={
                <View className="rounded-full bg-neutral-light px-3 py-1">
                  <Text
                    variant="caption"
                    color="muted"
                    className="font-semibold"
                  >
                    {config.label}
                  </Text>
                </View>
              }
            />
          );
        })}
      </Card>
    </Screen>
  );
}
