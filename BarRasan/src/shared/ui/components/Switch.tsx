// src/shared/ui/components/Switch.tsx
import React, { useMemo } from "react";
import { Pressable, Switch as RNSwitch, View } from "react-native";

import { tokens } from "../../../theme/tokens";
import { cn } from "../../utils/cn";
import { Text } from "./Text";

export type SwitchProps = {
  label?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
  size?: "md";
  className?: string;
  labelClassName?: string;
  testID?: string;
};

export function Switch({
  label,
  value,
  onValueChange,
  disabled = false,
  className,
  labelClassName,
  testID,
}: SwitchProps) {
  const hasLabel = typeof label === "string" && label.trim().length > 0;

  const trackColor = useMemo(
    () => ({
      false: disabled
        ? tokens.colors.status.neutral.light
        : tokens.colors.neutral.border,
      true: disabled
        ? tokens.colors.status.neutral.light
        : tokens.colors.primary.DEFAULT,
    }),
    [disabled],
  );

  const thumbColor = disabled
    ? tokens.colors.neutral.iconMuted
    : tokens.colors.neutral.surface;

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value);
    }
  };

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      hitSlop={10}
      className={cn(
        hasLabel ? "w-full" : "self-start",
        "flex-row items-center justify-between",
        disabled ? "opacity-60" : "active:opacity-90",
        className,
      )}
    >
      {hasLabel ? (
        <View className="flex-1 pe-3">
          <Text
            numberOfLines={2}
            className={cn(
              "font-body text-[14px] font-medium",
              disabled ? "text-muted" : "text-text",
              labelClassName,
            )}
          >
            {label}
          </Text>
        </View>
      ) : null}

      <RNSwitch
        value={value}
        disabled={disabled}
        onValueChange={onValueChange}
        trackColor={trackColor}
        thumbColor={thumbColor}
        ios_backgroundColor={trackColor.false}
      />
    </Pressable>
  );
}

export default Switch;
