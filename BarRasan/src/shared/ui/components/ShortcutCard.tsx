// src/shared/ui/components/ShortcutCard.tsx
import React from "react";
import { Pressable, View, type ViewStyle } from "react-native";

import { tokens } from "../../../theme/tokens";
import { Text } from "./Text";
import { cn } from "../../utils/cn";

type Props = {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  cardBackground?: string;
  iconBackground?: string;
  titleColor?: string;
  onPress?: () => void;
  style?: ViewStyle;
  className?: string;
};

const CARD_RADIUS = 28;
const ICON_RADIUS = 16;

export default function ShortcutCard({
  title,
  subtitle,
  icon,
  cardBackground = tokens.colors.primary.lighter,
  iconBackground = "transparent",
  titleColor = tokens.colors.neutral.text,
  onPress,
  style,
  className,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? "button" : undefined}
      className={cn(
        "items-center justify-center px-3 py-5",
        !onPress && "opacity-60",
        className,
      )}
      style={[
        style,
        {
          backgroundColor: cardBackground,
          borderRadius: CARD_RADIUS,
          overflow: "hidden",
        },
      ]}
    >
      <View
        className="h-22 w-22 items-center justify-center"
        style={{
          backgroundColor: iconBackground,
          borderRadius: ICON_RADIUS,
          overflow: "hidden",
        }}
      >
        {icon}
      </View>

      <View className="mt-3 items-center justify-center">
        <Text className="text-[16px] font-normal" style={{ color: titleColor }}>
          {title}
        </Text>

        {subtitle ? (
          <Text className="mt-1 text-[14px] text-muted">{subtitle}</Text>
        ) : null}
      </View>
    </Pressable>
  );
}
