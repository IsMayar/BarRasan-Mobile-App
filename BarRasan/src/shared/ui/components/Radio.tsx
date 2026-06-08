// src/shared/ui/components/Radio.tsx
import React, { useMemo } from "react";
import { Pressable, View } from "react-native";
import { cn } from "../../utils/cn";
import { Text } from "./Text";
import { useRadioGroup } from "./RadioGroup";

export type RadioSize = "sm" | "md";

export type RadioProps<T extends string = string> = {
  value: T;
  label: string;
  subtitle?: string;
  disabled?: boolean;
  size?: RadioSize;
  className?: string;
  labelClassName?: string;
  subtitleClassName?: string;
  testID?: string;
};

export function Radio<T extends string = string>({
  value,
  label,
  subtitle,
  disabled: disabledProp,
  size = "md",
  className,
  labelClassName,
  subtitleClassName,
  testID,
}: RadioProps<T>) {
  const group = useRadioGroup<T>();

  const selected = group.value === value;
  const disabled = group.disabled || !!disabledProp;

  const cfg = useMemo(() => {
    if (size === "sm")
      return { outer: "w-5 h-5", inner: "w-2 h-2", gap: "gap-3" };
    return { outer: "w-6 h-6", inner: "w-2.5 h-2.5", gap: "gap-3" };
  }, [size]);

  const outerCls = useMemo(() => {
    if (disabled) return "border-border bg-surface";
    if (group.state === "invalid") return "border-danger bg-surface";
    return selected ? "border-primary bg-surface" : "border-border bg-surface";
  }, [disabled, selected, group.state]);

  const innerCls = useMemo(() => {
    if (!selected) return "opacity-0 scale-75";
    if (disabled) return "opacity-100 scale-100 bg-border";
    return "opacity-100 scale-100 bg-primary";
  }, [selected, disabled]);

  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={() => group.onChange(value)}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      hitSlop={10}
      className={cn(
        "w-full flex-row items-center",
        cfg.gap,
        disabled ? "opacity-60" : "active:opacity-90",
        className,
      )}
    >
      <View
        className={cn(
          "items-center justify-center rounded-full border",
          cfg.outer,
          outerCls,
        )}
      >
        <View className={cn("rounded-full", cfg.inner, innerCls)} />
      </View>

      <View className="flex-1 min-w-0">
        <Text
          numberOfLines={2}
          className={cn(
            "font-body text-[14px] font-medium text-text",
            labelClassName,
          )}
        >
          {label}
        </Text>

        {subtitle ? (
          <Text
            numberOfLines={2}
            className={cn(
              "mt-1 font-body text-[12px] text-muted",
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

export default Radio;
