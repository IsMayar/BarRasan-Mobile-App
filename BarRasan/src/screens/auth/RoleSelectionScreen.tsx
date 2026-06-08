import React from "react";
import { View, Pressable } from "react-native";
import { CommonActions } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import {
  useAppState,
  type UserRole,
  roleLabels,
} from "../../shared/context/AppStateContext";
import { roleDescriptions } from "../../shared/data/mockData";

const roleConfig: Record<
  UserRole,
  {
    icon: keyof typeof Ionicons.glyphMap;
    color: string;
    bg: string;
    border: string;
  }
> = {
  importer: {
    icon: "business-outline",
    color: "text-cyan-700",
    bg: "bg-cyan-50",
    border: "border-cyan-200",
  },
  driver: {
    icon: "car-outline",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
  },
  warehouse: {
    icon: "file-tray-stacked-outline",
    color: "text-violet-700",
    bg: "bg-violet-50",
    border: "border-violet-200",
  },
  buyer: {
    icon: "bag-check-outline",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
  },
  admin: {
    icon: "shield-checkmark-outline",
    color: "text-rose-700",
    bg: "bg-rose-50",
    border: "border-rose-200",
  },
};

export function RoleSelectionScreen({
  navigation,
}: NativeStackScreenProps<AuthStackParamList, "RoleSelection">) {
  const { setRole } = useAppState();

  const selectRole = (role: UserRole) => {
    setRole(role);
    navigation.dispatch(
      CommonActions.reset({ index: 0, routes: [{ name: "Main" }] }),
    );
  };

  return (
    <Screen>
      <AppHeader
        title="Choose your workspace"
        subtitle="Preview KarwanHub as different user types."
      />

      <View className="mb-4 flex-row items-center gap-3 rounded-2xl bg-slate-50 p-4">
        <Ionicons name="eye-outline" size={18} color="#64748B" />
        <AppText variant="caption" className="flex-1 text-slate-500">
          This is a demo preview. In production, roles are assigned during
          onboarding.
        </AppText>
      </View>

      <View className="gap-3">
        {(Object.keys(roleLabels) as UserRole[]).map((role) => {
          const config = roleConfig[role];
          return (
            <Pressable
              key={role}
              onPress={() => selectRole(role)}
              className={`flex-row items-center gap-4 rounded-2xl border ${config.border} ${config.bg} p-4 active:opacity-80`}
            >
              <View className="h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                <Ionicons name={config.icon} size={24} color="#0F172A" />
              </View>
              <View className="flex-1">
                <AppText variant="subtitle" className={config.color}>
                  {roleLabels[role]}
                </AppText>
                <AppText variant="caption" className="mt-0.5 text-slate-500">
                  {roleDescriptions[role]}
                </AppText>
              </View>
              <View className="h-8 w-8 items-center justify-center rounded-full bg-white/80">
                <Ionicons name="chevron-forward" size={16} color="#94A3B8" />
              </View>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
