// src/shared/ui/components/Banner.tsx
import React, { useMemo } from "react";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type BannerVariant =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "neutral";

export type BannerProps = {
  text: string;
  variant?: BannerVariant;
  className?: string;
};

type BannerConfig = {
  wrap: string;
  text: string;
  iconName: React.ComponentProps<typeof Ionicons>["name"];
  iconColor: string;
};

export function Banner({
  text,
  variant = "info",
  className,
}: BannerProps): React.JSX.Element {
  const cfg = useMemo<BannerConfig>(() => {
    switch (variant) {
      case "success":
        return {
          wrap: "border-success bg-success-light",
          text: "text-success",
          iconName: "checkmark-circle",
          iconColor: tokens.colors.status.success.DEFAULT,
        };
      case "warning":
        return {
          wrap: "border-warning bg-warning-light",
          text: "text-warning",
          iconName: "warning",
          iconColor: tokens.colors.status.warning.DEFAULT,
        };
      case "error":
        return {
          wrap: "border-danger bg-danger-light",
          text: "text-danger",
          iconName: "close-circle",
          iconColor: tokens.colors.status.error.DEFAULT,
        };
      case "neutral":
        return {
          wrap: "border-border bg-neutral-light",
          text: "text-muted",
          iconName: "information-circle",
          iconColor: tokens.colors.status.neutral.DEFAULT,
        };
      default:
        return {
          wrap: "border-info bg-info-light",
          text: "text-info",
          iconName: "information-circle",
          iconColor: tokens.colors.status.info.DEFAULT,
        };
    }
  }, [variant]);

  return (
    <View
      className={cn("w-full rounded-2xl px-4 py-3", cfg.wrap, className)}
      style={{ borderStartWidth: 4 }}
    >
      <View className="flex-row items-start">
        <View className="mt-0.5 mr-3">
          <Ionicons name={cfg.iconName} size={18} color={cfg.iconColor} />
        </View>
        <Text
          className={cn("flex-1 font-body text-[13px] leading-5", cfg.text)}
        >
          {text}
        </Text>
      </View>
    </View>
  );
}

export default Banner;
