// src/shared/ui/components/Avatar.tsx
import React from "react";
import { Image, View, type ViewProps } from "react-native";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export type AvatarProps = Omit<ViewProps, "children"> & {
  src?: string;
  alt?: string;
  name?: string | null;
  fallback?: string;
  size?: AvatarSize;
  sizePx?: number;
  className?: string;
  imageClassName?: string;
  textClassName?: string;
};

export function Avatar({
  src,
  alt,
  name,
  fallback,
  size = "md",
  sizePx,
  className,
  imageClassName,
  textClassName,
  ...rest
}: AvatarProps) {
  const sizeMap: Record<AvatarSize, { wrapper: string; text: string }> = {
    sm: { wrapper: "w-8 h-8", text: "text-xs" },
    md: { wrapper: "w-10 h-10", text: "text-sm" },
    lg: { wrapper: "w-14 h-14", text: "text-base" },
    xl: { wrapper: "w-20 h-20", text: "text-lg" },
  };

  const derivedFallback = fallback
    ? fallback
    : String(name || "?")
        .charAt(0)
        .toUpperCase();

  const dynamicSizeStyle = sizePx
    ? { width: sizePx, height: sizePx, borderRadius: sizePx / 2 }
    : undefined;

  return (
    <View
      className={cn(
        "items-center justify-center overflow-hidden rounded-full bg-icon-muted",
        !sizePx && sizeMap[size].wrapper,
        className,
      )}
      style={[
        dynamicSizeStyle,
        !dynamicSizeStyle
          ? { backgroundColor: tokens.colors.primary.DEFAULT }
          : undefined,
      ]}
      accessibilityRole="image"
      accessibilityLabel={alt ?? name ?? "avatar"}
      {...rest}
    >
      {src ? (
        <Image
          source={{ uri: src }}
          className={cn("h-full w-full", imageClassName)}
          resizeMode="cover"
        />
      ) : (
        <Text
          className={cn(
            "font-body font-bold text-white",
            !sizePx && sizeMap[size].text,
            textClassName,
          )}
        >
          {derivedFallback}
        </Text>
      )}
    </View>
  );
}

export default Avatar;
