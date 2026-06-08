// src/shared/ui/components/SegmentedControl.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  View,
  type ViewStyle,
  type LayoutChangeEvent,
  I18nManager,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { Text } from "./Text";
import { cn } from "../../utils/cn";

export type SegmentedOption<T extends string> = {
  label: string;
  value: T;
  disabled?: boolean;
  testID?: string;
};

export type SegmentedControlSize = "sm" | "md" | "lg";

export type SegmentedControlProps<T extends string> = {
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (next: T) => void;
  size?: SegmentedControlSize;
  style?: ViewStyle;
  className?: string;
  itemClassName?: string;
  activeItemClassName?: string;
  labelClassName?: string;
  activeLabelClassName?: string;
  testID?: string;
};

const SIZE_CFG: Record<
  SegmentedControlSize,
  { height: number; pad: number; radiusCls: string; text: string }
> = {
  sm: { height: 38, pad: 4, radiusCls: "rounded-xl", text: "text-[13px]" },
  md: { height: 44, pad: 4, radiusCls: "rounded-2xl", text: "text-[14px]" },
  lg: { height: 52, pad: 6, radiusCls: "rounded-2xl", text: "text-[15px]" },
};

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  size = "md",
  style,
  className,
  itemClassName,
  activeItemClassName,
  labelClassName,
  activeLabelClassName,
  testID,
}: SegmentedControlProps<T>) {
  const cfg = SIZE_CFG[size];
  const [containerW, setContainerW] = useState(0);

  const activeIndex = useMemo(() => {
    const idx = options.findIndex((o) => o.value === value);
    return idx >= 0 ? idx : 0;
  }, [options, value]);

  const x = useSharedValue(0);
  const segmentW =
    options.length > 0
      ? Math.max(0, (containerW - cfg.pad * 2) / options.length)
      : 0;

  const targetX = useMemo(() => {
    if (options.length === 0) return 0;
    const i = Math.min(Math.max(activeIndex, 0), options.length - 1);
    const visualIndex = I18nManager.isRTL ? options.length - 1 - i : i;
    return cfg.pad + visualIndex * segmentW;
  }, [activeIndex, options.length, cfg.pad, segmentW]);

  useEffect(() => {
    x.value = withTiming(targetX, { duration: 130 });
  }, [targetX, x]);
  const onLayout = (e: LayoutChangeEvent) => {
    setContainerW(e.nativeEvent.layout.width);
  };
  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: x.value }],
    width: segmentW,
    height: cfg.height,
  }));

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      className={cn(
        "w-full rounded-2xl border border-border bg-border/30",
        className,
      )}
      style={[{ padding: cfg.pad }, style]}
      onLayout={onLayout}
    >
      {containerW > 0 && options.length > 0 ? (
        <Animated.View
          pointerEvents="none"
          className={cn(
            "absolute top-1 bg-primary shadow-sm",
            cfg.radiusCls,
            activeItemClassName,
          )}
          style={[{ left: 0 }, indicatorStyle]}
        />
      ) : null}
      <View style={{ flexDirection: "row", gap: 4 }}>
        {options.map((opt) => {
          const selected = opt.value === value;
          const disabled = !!opt.disabled;
          return (
            <Pressable
              key={opt.value}
              testID={opt.testID}
              onPress={() => !disabled && onChange(opt.value)}
              disabled={disabled}
              accessibilityRole="tab"
              accessibilityState={{ selected, disabled }}
              className={cn(
                "items-center justify-center",
                disabled ? "opacity-50" : "active:opacity-85",
                itemClassName,
              )}
              style={{ height: cfg.height, flex: 1 }}
            >
              <Text
                numberOfLines={1}
                className={cn(
                  "font-body font-medium",
                  cfg.text,
                  selected ? "text-white" : "text-muted",
                  labelClassName,
                  selected && activeLabelClassName,
                )}
              >
                {opt.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
