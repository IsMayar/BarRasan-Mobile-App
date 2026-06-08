// src/shared/ui/components/Checkbox.tsx
import React, { useMemo } from "react";
import { Pressable, View } from "react-native";
import { Check } from "lucide-react-native";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type CheckboxSize = "sm" | "md";
export type CheckboxVariant = "default" | "danger";

export type CheckboxProps = {
  label: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  subtitle?: string;
  disabled?: boolean;
  size?: CheckboxSize;
  variant?: CheckboxVariant;
  className?: string;
  boxClassName?: string;
  labelClassName?: string;
  subtitleClassName?: string;
  testID?: string;
};

export function Checkbox({
  label,
  value,
  onValueChange,
  subtitle,
  disabled = false,
  size = "md",
  variant = "default",
  className,
  boxClassName,
  labelClassName,
  subtitleClassName,
  testID,
}: CheckboxProps) {
  const cfg = useMemo(
    () =>
      size === "sm"
        ? {
            box: "w-5 h-5 rounded-md",
            icon: 14,
            gap: "gap-3",
            label: "text-[14px]",
            subtitle: "text-[12px]",
          }
        : {
            box: "w-6 h-6 rounded-lg",
            icon: 16,
            gap: "gap-3",
            label: "text-[14px]",
            subtitle: "text-[12px]",
          },
    [size],
  );

  const colors = useMemo(() => {
    if (disabled)
      return {
        boxBorder: "border-border",
        boxBg: value ? "bg-border/40" : "bg-surface",
        icon: tokens.colors.neutral.iconMuted,
        label: "text-muted",
        subtitle: "text-muted",
      };
    if (variant === "danger")
      return value
        ? {
            boxBorder: "border-danger",
            boxBg: "bg-danger",
            icon: tokens.colors.neutral.surface,
            label: "text-text",
            subtitle: "text-muted",
          }
        : {
            boxBorder: "border-border",
            boxBg: "bg-surface",
            icon: tokens.colors.neutral.surface,
            label: "text-text",
            subtitle: "text-muted",
          };
    return value
      ? {
          boxBorder: "border-primary",
          boxBg: "bg-primary",
          icon: tokens.colors.neutral.surface,
          label: "text-text",
          subtitle: "text-muted",
        }
      : {
          boxBorder: "border-border",
          boxBg: "bg-surface",
          icon: tokens.colors.neutral.surface,
          label: "text-text",
          subtitle: "text-muted",
        };
  }, [disabled, value, variant]);

  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value, disabled }}
      className={cn(
        "w-full flex-row items-center",
        cfg.gap,
        disabled ? "opacity-60" : "active:opacity-90",
        className,
      )}
      hitSlop={10}
    >
      <View
        className={cn(
          "items-center justify-center border",
          cfg.box,
          colors.boxBorder,
          colors.boxBg,
          boxClassName,
        )}
      >
        {value ? <Check size={cfg.icon} color={colors.icon} /> : null}
      </View>
      <View className={cn("flex-1 min-w-0")}>
        <Text
          numberOfLines={2}
          className={cn(
            "font-body font-medium",
            cfg.label,
            colors.label,
            labelClassName,
          )}
        >
          {label}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={2}
            className={cn(
              "mt-1 font-body",
              cfg.subtitle,
              colors.subtitle,
              subtitleClassName,
            )}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

export default Checkbox;
