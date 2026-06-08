// src/shared/ui/components/Skeleton.tsx
import React, { useEffect } from "react";
import { View, type DimensionValue } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export type SkeletonVariant = "rect" | "circle" | "line";

export type SkeletonProps = {
  width?: DimensionValue;
  height?: DimensionValue;
  variant?: SkeletonVariant;
  className?: string;
};

export function Skeleton({
  width = "100%",
  height = 16,
  variant = "rect",
  className,
}: SkeletonProps) {
  const translateX = useSharedValue(-200);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(200, { duration: 1200, easing: Easing.linear }),
      -1,
      false,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const shapeCls =
    variant === "circle"
      ? "rounded-full"
      : variant === "line"
        ? "rounded-md"
        : "rounded-xl";

  return (
    <View
      style={{ width, height }}
      className={cn("overflow-hidden bg-neutral-light", shapeCls, className)}
    >
      <AnimatedGradient
        colors={[
          tokens.colors.neutral.border,
          tokens.colors.status.neutral.light,
          tokens.colors.neutral.border,
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[{ width: "100%", height: "100%" }, animatedStyle]}
      />
    </View>
  );
}

export default Skeleton;
