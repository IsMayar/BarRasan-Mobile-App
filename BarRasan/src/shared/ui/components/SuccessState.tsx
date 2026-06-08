// src/shared/ui/components/SuccessState.tsx
import React from "react";
import { View, type ViewProps } from "react-native";

import { Text } from "./Text";
import { Button } from "./Button";
import { cn } from "../../utils/cn";

export type SuccessStateProps = Omit<ViewProps, "children"> & {
  title?: string;
  subtitle?: string;
  titleVariant?: "normal" | "lg";
  actionLabel?: string;
  onActionPress?: () => void;
  hideAction?: boolean;
  icon?: React.ReactNode;
  className?: string;
  iconWrapClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  actionWrapClassName?: string;
};

export function SuccessState({
  title,
  subtitle,
  titleVariant = "normal",
  actionLabel,
  onActionPress,
  hideAction = false,
  icon,
  className,
  iconWrapClassName,
  titleClassName,
  subtitleClassName,
  actionWrapClassName,
  ...rest
}: SuccessStateProps) {
  const showAction =
    !hideAction && !!actionLabel && typeof onActionPress === "function";

  return (
    <View className={cn("items-center", className)} {...rest}>
      {!!icon ? (
        <View
          className={cn(
            "h-14 w-14 items-center justify-center rounded-full bg-success-light",
            iconWrapClassName,
          )}
        >
          {icon}
        </View>
      ) : null}

      <View className="mt-3 items-center px-6">
        <Text
          className={cn(
            "text-text text-center font-black",
            titleVariant === "lg" ? "text-[20px]" : "text-[18px]",
            titleClassName,
          )}
        >
          {title}
        </Text>

        {!!subtitle ? (
          <Text
            className={cn(
              "mt-1 text-muted text-center text-[14px]",
              subtitleClassName,
            )}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {showAction ? (
        <View className={cn("mt-4 self-stretch px-6", actionWrapClassName)}>
          <Button
            label={actionLabel}
            onPress={onActionPress}
            variant="primary"
            fullWidth
          />
        </View>
      ) : null}
    </View>
  );
}

export default SuccessState;
