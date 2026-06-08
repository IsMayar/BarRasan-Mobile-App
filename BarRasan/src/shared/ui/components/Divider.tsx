// src/shared/ui/components/Divider.tsx
import React, { useMemo } from "react";
import { View, type ViewProps } from "react-native";
import { cn } from "../../utils/cn";
import Text from "./Text";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerAlign = "start" | "center" | "end";
export type DividerVariant = "default" | "muted";

export type DividerProps = Omit<ViewProps, "children"> & {
  label?: string;
  orientation?: DividerOrientation;
  align?: DividerAlign;
  variant?: DividerVariant;
  thickness?: 1 | 2;
  inset?: boolean;
  spacing?: "none" | "sm" | "md" | "lg";
  className?: string;
  lineClassName?: string;
  labelClassName?: string;
};

export function Divider({
  label,
  orientation = "horizontal",
  align = "center",
  variant = "default",
  thickness = 1,
  inset = false,
  spacing = "md",
  className,
  lineClassName,
  labelClassName,
  ...rest
}: DividerProps) {
  const spacingCls = useMemo(() => {
    switch (spacing) {
      case "none":
        return "";
      case "sm":
        return "my-2";
      case "lg":
        return "my-5";
      default:
        return "my-4";
    }
  }, [spacing]);
  const insetCls = inset ? "px-4" : "";
  const lineColorCls = variant === "muted" ? "bg-border/60" : "bg-border";
  const lineThicknessCls = thickness === 2 ? "h-0.5" : "h-px";
  const vThicknessCls = thickness === 2 ? "w-0.5" : "w-px";

  if (orientation === "vertical")
    return (
      <View className={cn("self-stretch", spacingCls, className)} {...rest}>
        <View
          className={cn("flex-1", lineColorCls, vThicknessCls, lineClassName)}
        />
      </View>
    );

  if (!label)
    return (
      <View className={cn(spacingCls, insetCls, className)} {...rest}>
        <View
          className={cn(
            "w-full",
            lineColorCls,
            lineThicknessCls,
            lineClassName,
          )}
        />
      </View>
    );

  const sideLine = cn("flex-1", lineColorCls, lineThicknessCls, lineClassName);
  const leftFlex = align === "start" ? "flex-[0.18]" : "flex-1";
  const rightFlex = align === "end" ? "flex-[0.18]" : "flex-1";

  return (
    <View className={cn(spacingCls, insetCls, className)} {...rest}>
      <View className={cn("items-center gap-3", "flex-row")}>
        <View className={cn(sideLine, leftFlex)} />
        <Text
          className={cn("font-body text-[12px] text-muted", labelClassName)}
          numberOfLines={1}
        >
          {label}
        </Text>
        <View className={cn(sideLine, rightFlex)} />
      </View>
    </View>
  );
}

export default Divider;
