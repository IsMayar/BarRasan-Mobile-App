// src/shared/ui/components/IconButton.tsx
import React, { useMemo } from "react";
import {
  Pressable,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";

export type IconButtonVariant = "filled" | "outline" | "ghost";
export type IconButtonSize = "sm" | "md" | "lg" | "xl";

type IconLikeProps = {
  color?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export type IconButtonProps = Omit<PressableProps, "children"> & {
  icon: React.ReactNode;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  className?: string;
  iconColor?: string;
  iconSize?: number;
  iconStyle?: StyleProp<ViewStyle>;
};

function isIconElement(
  node: React.ReactNode,
): node is React.ReactElement<IconLikeProps> {
  return React.isValidElement(node);
}

export function IconButton({
  icon,
  variant = "filled",
  size = "md",
  disabled = false,
  className,
  iconColor,
  iconSize,
  iconStyle,
  onPress,
  ...rest
}: IconButtonProps) {
  const sizeConfig = useMemo(() => {
    switch (size) {
      case "sm":
        return {
          wrap: "w-9 h-9 rounded-2xl",
          icon: 18,
        };
      case "lg":
        return {
          wrap: "w-12 h-12 rounded-2xl",
          icon: 22,
        };
      case "xl":
        return {
          wrap: "w-16 h-16 rounded-2xl",
          icon: 28,
        };
      default:
        return {
          wrap: "w-10 h-10 rounded-2xl",
          icon: 20,
        };
    }
  }, [size]);

  const variantConfig = useMemo(() => {
    switch (variant) {
      case "outline":
        return {
          wrap: "bg-surface border border-primary",
          color: tokens.colors.primary.DEFAULT,
          pressed: "active:bg-primary-light",
        };

      case "ghost":
        return {
          wrap: "bg-transparent border border-transparent",
          color: tokens.colors.primary.DEFAULT,
          pressed: "active:bg-neutral-light",
        };

      case "filled":
      default:
        return {
          wrap: "bg-primary border border-transparent",
          color: tokens.colors.neutral.surface,
          pressed: "active:opacity-90",
        };
    }
  }, [variant]);

  const resolvedIconColor = iconColor ?? variantConfig.color;
  const resolvedIconSize = iconSize ?? sizeConfig.icon;

  const renderedIcon = useMemo(() => {
    if (!isIconElement(icon)) return icon;

    return React.cloneElement(icon, {
      color: icon.props.color ?? resolvedIconColor,
      size: icon.props.size ?? resolvedIconSize,
      style: [icon.props.style, iconStyle],
    });
  }, [icon, iconStyle, resolvedIconColor, resolvedIconSize]);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      className={cn(
        "items-center justify-center",
        sizeConfig.wrap,
        variantConfig.wrap,
        disabled ? "opacity-50" : variantConfig.pressed,
        className,
      )}
      {...rest}
    >
      <View className="items-center justify-center">{renderedIcon}</View>
    </Pressable>
  );
}

export default IconButton;
