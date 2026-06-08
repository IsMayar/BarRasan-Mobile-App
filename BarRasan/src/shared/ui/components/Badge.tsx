// src/shared/ui/components/Badge.tsx
import React, { useMemo } from "react";
import { View, type ViewProps } from "react-native";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type BadgeVariant =
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "neutral"
  | "accent";
export type BadgeSize = "xs" | "sm" | "md" | "lg";

type IconLikeProps = { color?: string; size?: number };

export type BadgeProps = Omit<ViewProps, "children"> & {
  label: string;
  variant?: BadgeVariant;
  size?: BadgeSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  textClassName?: string;
  iconClassName?: string;
  iconColor?: string;
  iconSize?: number;
};

function isIconElement(
  node: React.ReactNode,
): node is React.ReactElement<IconLikeProps> {
  if (!React.isValidElement(node)) return false;
  const props = (node as React.ReactElement<any>).props;
  return props != null && typeof props === "object";
}

export function Badge({
  label,
  variant = "neutral",
  size = "sm",
  leftIcon,
  rightIcon,
  className,
  textClassName,
  iconClassName,
  iconColor,
  iconSize,
  ...rest
}: BadgeProps) {
  const variantMap: Record<BadgeVariant, string> = {
    success: "bg-success-light",
    danger: "bg-danger-light",
    warning: "bg-warning-light",
    info: "bg-info-light",
    neutral: "bg-neutral-light",
    accent: "bg-accent",
  };

  const textVariantMap: Record<BadgeVariant, string> = {
    success: "text-success",
    danger: "text-danger",
    warning: "text-warning",
    info: "text-info",
    neutral: "text-neutral",
    accent: "text-primary-dark",
  };

  const sizeMap: Record<
    BadgeSize,
    { wrap: string; text: string; icon: number; gap: number }
  > = {
    xs: { wrap: "px-2 py-1", text: "text-[11px]", icon: 12, gap: 4 },
    sm: { wrap: "px-3 py-1", text: "text-[12px]", icon: 14, gap: 6 },
    md: { wrap: "px-4 py-1.5", text: "text-[13px]", icon: 16, gap: 6 },
    lg: { wrap: "px-6 py-2", text: "text-[13px]", icon: 16, gap: 6 },
  };

  const computedIconColor = useMemo(() => {
    if (iconColor) return iconColor;
    switch (variant) {
      case "success":
        return tokens.colors.status.success.DEFAULT;
      case "danger":
        return tokens.colors.status.error.DEFAULT;
      case "warning":
        return tokens.colors.status.warning.DEFAULT;
      case "accent":
        return tokens.colors.primary.ink;
      default:
        return tokens.colors.status.neutral.DEFAULT;
    }
  }, [iconColor, variant]);

  const computedIconSize = iconSize ?? sizeMap[size].icon;

  const renderIcon = (node?: React.ReactNode) => {
    if (!node) return null;
    if (isIconElement(node)) {
      const injected: IconLikeProps = {};
      if (node.props.color == null) injected.color = computedIconColor;
      if (node.props.size == null) injected.size = computedIconSize;
      return React.cloneElement(node, injected);
    }
    return node;
  };

  return (
    <View
      className={cn(
        "self-start items-center rounded-full flex-row",
        variantMap[variant],
        sizeMap[size].wrap,
        className,
      )}
      style={{ gap: sizeMap[size].gap }}
      {...rest}
    >
      {leftIcon ? (
        <View className={cn("items-center justify-center", iconClassName)}>
          {renderIcon(leftIcon)}
        </View>
      ) : null}
      <Text
        numberOfLines={1}
        className={cn(
          "font-body font-medium",
          textVariantMap[variant],
          sizeMap[size].text,
          textClassName,
        )}
      >
        {label}
      </Text>
      {rightIcon ? (
        <View className={cn("items-center justify-center", iconClassName)}>
          {renderIcon(rightIcon)}
        </View>
      ) : null}
    </View>
  );
}

export default Badge;
