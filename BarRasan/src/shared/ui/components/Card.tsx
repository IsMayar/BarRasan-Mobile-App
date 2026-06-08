// src/shared/ui/components/Card.tsx
import React from "react";
import {
  Pressable,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type CardVariant = "default" | "elevated" | "outlined" | "gradient";

export type CardProps = Omit<ViewProps, "children"> & {
  variant?: CardVariant;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  className?: string;
  contentClassName?: string;
  accessibilityLabel?: string;
  testID?: string;
  radius?: number;
};

function renderSlot(node?: React.ReactNode) {
  if (node == null) return null;

  if (typeof node === "string" || typeof node === "number") {
    return (
      <Text className="text-[16px] font-black text-text" numberOfLines={1}>
        {String(node)}
      </Text>
    );
  }

  return node;
}

export function Card({
  variant = "default",
  header,
  footer,
  children,
  onPress,
  disabled = false,
  className,
  contentClassName,
  accessibilityLabel,
  testID,
  radius = 24,
  style,
  ...rest
}: CardProps) {
  const clickable = typeof onPress === "function";

  const baseCls = "overflow-hidden";
  const roundedStyle: ViewStyle = {
    borderRadius: radius,
    overflow: "hidden",
  };

  const variantCls = {
    default: "bg-surface",
    elevated: "bg-surface shadow-md",
    outlined: "bg-surface border border-border",
    gradient: "",
  }[variant];

  const rootStyle: StyleProp<ViewStyle> = [style, roundedStyle];

  const Inner = (
    <>
      {header ? (
        <View className="px-4 pb-2 pt-4">{renderSlot(header)}</View>
      ) : null}

      <View className={cn("px-4 py-4", contentClassName)}>{children}</View>

      {footer ? (
        <View className="px-4 pb-4 pt-2">{renderSlot(footer)}</View>
      ) : null}
    </>
  );

  if (variant === "gradient") {
    if (clickable) {
      return (
        <Pressable
          testID={testID}
          onPress={onPress}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled }}
          className={cn(
            baseCls,
            "active:opacity-95",
            disabled && "opacity-60",
            className,
          )}
          style={rootStyle}
          {...rest}
        >
          <LinearGradient
            colors={[tokens.colors.primary.dark, tokens.colors.primary.darker]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={roundedStyle}
          >
            {Inner}
          </LinearGradient>
        </Pressable>
      );
    }

    return (
      <LinearGradient
        testID={testID}
        colors={[tokens.colors.primary.dark, tokens.colors.primary.darker]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className={cn(baseCls, className)}
        style={rootStyle}
        {...rest}
      >
        {Inner}
      </LinearGradient>
    );
  }

  if (clickable) {
    return (
      <Pressable
        testID={testID}
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled }}
        className={cn(
          baseCls,
          variantCls,
          "active:opacity-95",
          disabled && "opacity-60",
          className,
        )}
        style={rootStyle}
        {...rest}
      >
        {Inner}
      </Pressable>
    );
  }

  return (
    <View
      testID={testID}
      className={cn(baseCls, variantCls, className)}
      style={rootStyle}
      {...rest}
    >
      {Inner}
    </View>
  );
}

export default Card;
