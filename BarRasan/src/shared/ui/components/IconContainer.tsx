// src/shared/ui/components/IconContainer.tsx
import React, { useMemo } from "react";
import { View, type ViewProps } from "react-native";
import { cn } from "../../utils/cn";

export type IconContainerVariant = "info" | "success" | "warning" | "danger";
export type IconContainerSize = "sm" | "md" | "lg" | "xl";

export type IconContainerProps = Omit<ViewProps, "children"> & {
  icon: React.ReactNode;
  variant?: IconContainerVariant;
  size?: IconContainerSize;
  className?: string;
};

export function IconContainer({
  icon,
  variant = "info",
  size = "md",
  className,
  ...rest
}: IconContainerProps) {
  const sizeCls = useMemo(() => {
    switch (size) {
      case "sm":
        return "w-9 h-9 rounded-2xl";
      case "lg":
        return "w-12 h-12 rounded-2xl";
      case "xl":
        return "w-16 h-16 rounded-full";
      default:
        return "w-10 h-10 rounded-2xl";
    }
  }, [size]);

  const variantCls = useMemo(() => {
    switch (variant) {
      case "success":
        return "bg-success text-success";
      case "warning":
        return "bg-warning-light text-warning";
      case "danger":
        return "bg-danger-light text-danger";
      default:
        return "bg-info-light text-info";
    }
  }, [variant]);

  return (
    <View
      className={cn(
        "items-center justify-center",
        sizeCls,
        variantCls,
        className,
      )}
      {...rest}
    >
      {icon}
    </View>
  );
}

export default IconContainer;
