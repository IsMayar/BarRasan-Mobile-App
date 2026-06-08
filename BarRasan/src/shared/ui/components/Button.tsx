// src/shared/ui/components/Button.tsx
import React, { useMemo } from "react";
import {
  ActivityIndicator,
  Pressable,
  View,
  type PressableProps,
  type ViewStyle,
} from "react-native";

import { cn } from "../../utils/cn";
import Text from "./Text";
import { tokens } from "../../../theme/tokens";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "link"
  | "success"
  | "danger"
  | "warning"
  | "info";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = Omit<PressableProps, "children" | "style"> & {
  label: string;
  loadingLabel?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
  textClassName?: string;
  style?: ViewStyle;
};

type SizeConfig = {
  height: number;
  paddingHorizontal: number;
  fontSize: number;
  radiusClassName: string;
  gapClassName: string;
};

type VariantConfig = {
  inline: boolean;
  containerClassName: string;
  textClassName: string;
  spinnerColor: string;
  pressedClassName?: string;
};

export function Button({
  label,
  loadingLabel,
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  disabled = false,
  loading = false,
  fullWidth = false,
  className,
  textClassName,
  style,
  onPress,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const visibleLabel = loading && loadingLabel ? loadingLabel : label;

  const sizeConfig = useMemo<SizeConfig>(() => {
    switch (size) {
      case "sm":
        return {
          height: 38,
          paddingHorizontal: 16,
          fontSize: 14,
          radiusClassName: "rounded-2xl",
          gapClassName: "gap-2",
        };

      case "lg":
        return {
          height: 52,
          paddingHorizontal: 22,
          fontSize: 16,
          radiusClassName: "rounded-2xl",
          gapClassName: "gap-3",
        };

      case "md":
      default:
        return {
          height: 44,
          paddingHorizontal: 18,
          fontSize: 15,
          radiusClassName: "rounded-2xl",
          gapClassName: "gap-2.5",
        };
    }
  }, [size]);

  const variantConfig = useMemo<VariantConfig>(() => {
    switch (variant) {
      case "secondary":
        return {
          inline: false,
          containerClassName: "bg-primary-light border border-primary",
          textClassName: "text-primary",
          spinnerColor: tokens.colors.primary.DEFAULT,
          pressedClassName: "active:opacity-90",
        };

      case "outline":
        return {
          inline: false,
          containerClassName: "bg-surface border border-border",
          textClassName: "text-text",
          spinnerColor: tokens.colors.neutral.text,
          pressedClassName: "active:bg-neutral-light",
        };

      case "ghost":
        return {
          inline: false,
          containerClassName: "bg-transparent",
          textClassName: "text-primary",
          spinnerColor: tokens.colors.primary.DEFAULT,
          pressedClassName: "active:bg-primary-lighter",
        };

      case "link":
        return {
          inline: true,
          containerClassName: "bg-transparent",
          textClassName: "text-primary",
          spinnerColor: tokens.colors.primary.DEFAULT,
        };

      case "success":
        return {
          inline: false,
          containerClassName: "bg-success",
          textClassName: "text-white",
          spinnerColor: tokens.colors.neutral.surface,
          pressedClassName: "active:opacity-90",
        };

      case "danger":
        return {
          inline: false,
          containerClassName: "bg-danger",
          textClassName: "text-white",
          spinnerColor: tokens.colors.neutral.surface,
          pressedClassName: "active:opacity-90",
        };

      case "warning":
        return {
          inline: false,
          containerClassName: "bg-warning",
          textClassName: "text-white",
          spinnerColor: tokens.colors.neutral.surface,
          pressedClassName: "active:opacity-90",
        };

      case "info":
        return {
          inline: false,
          containerClassName: "bg-info",
          textClassName: "text-white",
          spinnerColor: tokens.colors.neutral.surface,
          pressedClassName: "active:opacity-90",
        };

      case "primary":
      default:
        return {
          inline: false,
          containerClassName: "bg-primary",
          textClassName: "text-white",
          spinnerColor: tokens.colors.neutral.surface,
          pressedClassName: "active:opacity-90",
        };
    }
  }, [variant]);

  const disabledConfig = useMemo<VariantConfig | null>(() => {
    if (!isDisabled) return null;

    if (variant === "link" || variant === "ghost") {
      return {
        inline: variant === "link",
        containerClassName: "bg-transparent",
        textClassName: "text-muted",
        spinnerColor: tokens.colors.neutral.muted,
      };
    }

    if (variant === "outline") {
      return {
        inline: false,
        containerClassName: "bg-neutral-light border border-border",
        textClassName: "text-muted",
        spinnerColor: tokens.colors.neutral.muted,
      };
    }

    if (variant === "secondary") {
      return {
        inline: false,
        containerClassName: "bg-primary border border-primary",
        textClassName: "text-white",
        spinnerColor: tokens.colors.neutral.surface,
      };
    }

    return {
      inline: false,
      containerClassName: "bg-primary border border-primary",
      textClassName: "text-white",
      spinnerColor: tokens.colors.neutral.surface,
    };
  }, [isDisabled, variant]);

  const activeConfig = disabledConfig ?? variantConfig;

  const containerClassName = cn(
    "items-center justify-center",
    fullWidth ? "w-full" : "self-start",
    activeConfig.inline ? "p-0" : sizeConfig.radiusClassName,
    activeConfig.containerClassName,
    !activeConfig.inline && !isDisabled ? activeConfig.pressedClassName : "",
    className,
  );

  const finalTextClassName = cn(
    "font-body font-semibold",
    activeConfig.textClassName,
    textClassName,
  );

  const contentClassName = cn(
    "flex-row items-center justify-center",
    sizeConfig.gapClassName,
  );

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      className={containerClassName}
      style={[
        !activeConfig.inline
          ? {
              height: sizeConfig.height,
              paddingHorizontal: sizeConfig.paddingHorizontal,
            }
          : undefined,
        style,
      ]}
      {...rest}
    >
      <View className={contentClassName}>
        {loading ? (
          <ActivityIndicator size="small" color={activeConfig.spinnerColor} />
        ) : leftIcon ? (
          <View className="items-center justify-center">{leftIcon}</View>
        ) : null}

        <Text
          numberOfLines={1}
          className={finalTextClassName}
          style={{ fontSize: sizeConfig.fontSize }}
        >
          {visibleLabel}
        </Text>

        {!loading && rightIcon ? (
          <View className="items-center justify-center">{rightIcon}</View>
        ) : null}
      </View>
    </Pressable>
  );
}

export default Button;
