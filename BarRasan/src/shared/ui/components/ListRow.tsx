// src/shared/ui/components/ListRow.tsx
import React from "react";
import { Pressable, View, type ViewProps } from "react-native";

import { cn } from "../../utils/cn";
import { Text } from "./Text";

export type ListRowTone = "default" | "danger";

export type ListRowProps = Omit<ViewProps, "children"> & {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  right?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  tone?: ListRowTone;
  className?: string;
};

export function ListRow({
  title,
  subtitle,
  icon,
  right,
  onPress,
  disabled = false,
  tone = "default",
  className,
  ...rest
}: ListRowProps) {
  const danger = tone === "danger";
  const clickable = typeof onPress === "function";

  const content = (
    <View className="flex-row items-center gap-3">
      {icon ? (
        <View
          className={cn(
            "h-10 w-10 items-center justify-center rounded-2xl",
            danger ? "bg-danger-light" : "bg-neutral-light",
          )}
        >
          {icon}
        </View>
      ) : null}

      <View className="flex-1">
        <Text
          numberOfLines={1}
          className={cn(
            "text-[15px] font-semibold",
            danger ? "text-danger" : "text-text",
          )}
        >
          {title}
        </Text>

        {subtitle ? (
          <Text
            numberOfLines={2}
            className="mt-1 text-[13px] leading-5 text-muted"
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {right ? <View className="shrink-0">{right}</View> : null}
    </View>
  );

  if (clickable) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        className={cn(
          "rounded-2xl bg-surface px-4 py-4 active:opacity-90",
          disabled && "opacity-60",
          className,
        )}
        {...rest}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View
      className={cn(
        "rounded-2xl bg-surface px-4 py-4",
        disabled && "opacity-60",
        className,
      )}
      {...rest}
    >
      {content}
    </View>
  );
}

export default ListRow;
