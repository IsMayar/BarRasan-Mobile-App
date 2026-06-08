// src/shared/ui/components/SectionHeader.tsx
import React from "react";
import { Pressable, View, type ViewStyle } from "react-native";

import { tokens } from "../../../theme/tokens";
import Text from "./Text";

type Size = "sm" | "md" | "lg" | "xl";

type Props = {
  title: string;
  actionLabel?: string;
  onPressAction?: () => void;
  size?: Size;
  style?: ViewStyle;
};

export function SectionHeader({
  title,
  actionLabel,
  onPressAction,
  size = "md",
  style,
}: Props) {
  const showAction = Boolean(actionLabel && onPressAction);

  const titleSizeMap: Record<Size, string> = {
    sm: "text-[14px]",
    md: "text-[18px]",
    lg: "text-[22px]",
    xl: "text-[26px]",
  };

  const actionSizeMap: Record<Size, string> = {
    sm: "text-[12px]",
    md: "text-[14px]",
    lg: "text-[16px]",
    xl: "text-[18px]",
  };

  return (
    <View
      style={[
        style,
        {
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        },
      ]}
      className="mb-2 mt-3"
    >
      <Text className={`${titleSizeMap[size]} font-bold text-text`}>
        {title}
      </Text>

      {showAction ? (
        <Pressable
          onPress={onPressAction}
          hitSlop={10}
          accessibilityRole="button"
        >
          <Text className={`${actionSizeMap[size]} font-semibold text-primary`}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export default SectionHeader;
