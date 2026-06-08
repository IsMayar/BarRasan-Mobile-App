// src/shared/ui/components/Chip.tsx
import React, { useMemo } from "react";
import { Pressable, type StyleProp, type ViewStyle } from "react-native";
import { cn } from "../../utils/cn";
import Text from "./Text";

export type ChipProps = {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onPress?: () => void;
  minWidth?: number;
  className?: string;
};

export function Chip({
  label,
  active = false,
  disabled = false,
  onPress,
  minWidth,
  className,
}: ChipProps) {
  const baseClassName = useMemo(
    () =>
      cn(
        "min-h-[40px] items-center justify-center rounded-full border px-4 py-1.5",
        active ? "border-primary bg-primary-light" : "border-border bg-surface",
        disabled && "opacity-60",
        className,
      ),
    [active, disabled, className],
  );
  const baseStyle = useMemo<StyleProp<ViewStyle>>(
    () => (minWidth ? ({ minWidth } as ViewStyle) : undefined),
    [minWidth],
  );

  return (
    <Pressable
      disabled={disabled}
      onPress={disabled ? undefined : onPress}
      className={baseClassName}
      style={({ pressed }) =>
        [
          baseStyle,
          pressed && !disabled ? ({ opacity: 0.9 } as ViewStyle) : undefined,
        ] as StyleProp<ViewStyle>
      }
    >
      <Text
        className={cn(
          "font-body text-[14px] font-semibold",
          active ? "text-primary" : "text-muted",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export default Chip;
