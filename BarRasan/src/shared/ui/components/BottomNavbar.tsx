// src/shared/ui/components/BottomNavBar.tsx
import React, { useMemo } from "react";
import { Pressable, View, type StyleProp, type ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

export type BottomNavBarItem = { key: string; label: string; icon: IconName };

export type BottomNavBarProps = {
  items: BottomNavBarItem[];
  activeKey: string;
  onChange: (key: string) => void;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export function BottomNavBar({
  items,
  activeKey,
  onChange,
  className,
  style,
}: BottomNavBarProps) {
  const insets = useSafeAreaInsets();
  const paddingBottom = Math.max(insets.bottom, 12);

  const containerStyle = useMemo<StyleProp<ViewStyle>>(
    () => [
      {
        shadowColor: tokens.shadows.card.shadowColor,
        shadowOpacity: tokens.shadows.card.shadowOpacity,
        shadowRadius: tokens.shadows.card.shadowRadius,
        shadowOffset: tokens.shadows.card.shadowOffset,
        elevation: tokens.shadows.card.elevation,
      },
    ],
    [],
  );

  return (
    <View
      style={[{ paddingBottom }, style]}
      className={cn("w-full px-4", className)}
    >
      <View
        className="h-16 w-full items-center justify-between rounded-2xl border border-border bg-surface px-2 flex-row"
        style={containerStyle}
      >
        {items.map((item) => {
          const isActive = item.key === activeKey;
          return (
            <Pressable
              key={item.key}
              onPress={() => onChange(item.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={item.label}
              className={cn(
                "flex-1 items-center justify-center rounded-2xl py-2",
                isActive && "bg-primary-light",
              )}
              style={({ pressed }) =>
                pressed ? ({ opacity: 0.85 } as ViewStyle) : undefined
              }
            >
              <Ionicons
                name={item.icon}
                size={22}
                color={
                  isActive
                    ? tokens.colors.primary.DEFAULT
                    : tokens.colors.neutral.iconMuted
                }
              />
              <Text
                className={cn(
                  "mt-1 font-body text-[12px] font-semibold",
                  isActive ? "text-primary" : "text-muted",
                )}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default BottomNavBar;
