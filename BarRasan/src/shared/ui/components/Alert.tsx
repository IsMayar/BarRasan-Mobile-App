// src/shared/ui/components/Alert.tsx
import React, { useMemo } from "react";
import { Pressable, View } from "react-native";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type AlertVariant = "success" | "error" | "warning" | "info";

export type AlertProps = {
  variant?: AlertVariant;
  title?: string;
  description?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
};

export function Alert({
  variant = "info",
  title,
  description,
  dismissible,
  onDismiss,
  className,
}: AlertProps) {
  const cfg = useMemo(() => {
    switch (variant) {
      case "success":
        return {
          bg: "bg-success-light",
          text: "text-success",
          icon: (
            <CheckCircle2
              size={20}
              color={tokens.colors.status.success.DEFAULT}
            />
          ),
        };
      case "error":
        return {
          bg: "bg-danger-light",
          text: "text-danger",
          icon: (
            <XCircle size={20} color={tokens.colors.status.error.DEFAULT} />
          ),
        };
      case "warning":
        return {
          bg: "bg-warning-light",
          text: "text-warning",
          icon: (
            <AlertTriangle
              size={20}
              color={tokens.colors.status.warning.DEFAULT}
            />
          ),
        };
      default:
        return {
          bg: "bg-info-light",
          text: "text-info",
          icon: <Info size={20} color={tokens.colors.status.info.DEFAULT} />,
        };
    }
  }, [variant]);

  return (
    <View
      className={cn("w-full rounded-2xl p-4", cfg.bg, className)}
      style={{ borderStartWidth: 4 }}
    >
      <View className="flex-row items-start gap-3">
        {cfg.icon}
        <View className="flex-1">
          {title ? (
            <Text
              className={cn("font-body text-[14px] font-semibold", cfg.text)}
            >
              {title}
            </Text>
          ) : null}
          {description ? (
            <Text className={cn("mt-1 font-body text-[13px]", cfg.text)}>
              {description}
            </Text>
          ) : null}
        </View>
        {dismissible ? (
          <Pressable onPress={onDismiss} hitSlop={8} accessibilityRole="button">
            <X size={18} color={tokens.colors.neutral.muted} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

export default Alert;
