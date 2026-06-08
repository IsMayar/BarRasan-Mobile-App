// src/shared/ui/components/BackButton.tsx
import React, { useCallback } from "react";
import { Pressable, View, I18nManager } from "react-native";
import { ArrowLeft } from "lucide-react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type BackButtonProps = {
  label: string;
  onPress?: () => void;
  fallback?: () => void;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  testID?: string;
};

export function BackButton({
  label,
  onPress,
  fallback,
  disabled = false,
  className,
  labelClassName,
  testID,
}: BackButtonProps) {
  const handlePress = useCallback(() => {
    if (disabled) return;

    if (onPress) {
      onPress();
      return;
    }

    fallback?.();
  }, [disabled, onPress, fallback]);

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={12}
      className={cn(
        "flex-row items-center",
        disabled ? "opacity-60" : "active:opacity-85",
        className,
      )}
      style={{ gap: 10 }}
    >
      <View className="items-center justify-center">
        <ArrowLeft
          size={18}
          color={
            disabled
              ? tokens.colors.neutral.iconMuted
              : tokens.colors.primary.DEFAULT
          }
          style={
            I18nManager.isRTL ? { transform: [{ scaleX: -1 }] } : undefined
          }
        />
      </View>

      <Text
        numberOfLines={1}
        className={cn(
          "font-body text-[14px] font-medium underline",
          disabled ? "text-muted" : "text-primary",
          labelClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default BackButton;
