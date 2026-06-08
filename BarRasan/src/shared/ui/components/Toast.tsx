// src/shared/ui/components/Toast.tsx
import React from "react";
import { View } from "react-native";
import { CheckCircle2, Info, XCircle } from "lucide-react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type ToastKind = "success" | "error" | "info" | "default";

type Props = {
  message: string;
  kind?: ToastKind;
};

export default function Toast({ message, kind = "default" }: Props) {
  const cfg: Record<ToastKind, { bg: string; icon: React.ReactNode }> = {
    success: {
      bg: "bg-success",
      icon: <CheckCircle2 size={18} color={tokens.colors.neutral.surface} />,
    },
    error: {
      bg: "bg-danger",
      icon: <XCircle size={18} color={tokens.colors.neutral.surface} />,
    },
    info: {
      bg: "bg-info",
      icon: <Info size={18} color={tokens.colors.neutral.surface} />,
    },
    default: {
      bg: "bg-primary",
      icon: <Info size={18} color={tokens.colors.neutral.surface} />,
    },
  };

  return (
    <View
      className={cn(
        "w-full max-w-[420px] items-center gap-3 rounded-2xl px-4 py-3 shadow-lg",
        cfg[kind].bg,
      )}
      style={{ flexDirection: "row" }}
    >
      {cfg[kind].icon}
      <Text className="flex-1 font-body text-[14px] font-medium text-white">
        {message}
      </Text>
    </View>
  );
}
