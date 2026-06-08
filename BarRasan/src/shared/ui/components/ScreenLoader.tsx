// src/shared/ui/components/ScreenLoader.tsx
import React from "react";
import { ActivityIndicator, View } from "react-native";

import { Text } from "./Text";
import { tokens } from "../../../theme/tokens";
import { cn } from "../../utils/cn";

export type ScreenLoaderProps = {
  label?: string;
  className?: string;
};

export function ScreenLoader({ label, className }: ScreenLoaderProps) {
  return (
    <View className={cn("flex-1 items-center justify-center px-6", className)}>
      <ActivityIndicator size="large" color={tokens.colors.primary.DEFAULT} />

      {label ? (
        <Text className="mt-3 text-center text-[14px] text-muted">{label}</Text>
      ) : null}
    </View>
  );
}

export default ScreenLoader;
