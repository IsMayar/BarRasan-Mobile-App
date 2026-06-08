// src/shared/ui/components/AlertActionButton.tsx
import React from "react";
import { Pressable, type PressableProps } from "react-native";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type AlertActionButtonVariant = "primary" | "secondary";

type Props = Omit<PressableProps, "children"> & {
  label: string;
  variant?: AlertActionButtonVariant;
  className?: string;
  textClassName?: string;
};

export default function AlertActionButton({
  label,
  variant = "secondary",
  className,
  textClassName,
  ...rest
}: Props) {
  const isPrimary = variant === "primary";
  return (
    <Pressable
      accessibilityRole="button"
      className={cn(
        "h-16 flex-1 items-center justify-center rounded-[18px]",
        isPrimary ? "bg-primary" : "",
        className,
      )}
      style={
        !isPrimary
          ? { backgroundColor: tokens.colors.status.neutral.light }
          : undefined
      }
      {...rest}
    >
      <Text
        className={cn(
          "font-body text-[18px] font-medium",
          isPrimary ? "text-white" : "text-text",
          textClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
