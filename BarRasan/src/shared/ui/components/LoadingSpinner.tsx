// src/shared/ui/components/LoadingSpinner.tsx
import React, { useEffect } from "react";
import { View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from "react-native-reanimated";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import { Text } from "./Text";

const AnimatedView = Animated.createAnimatedComponent(View);

export type SpinnerSize = "xs" | "sm" | "md" | "lg";
export type SpinnerColor = "primary" | "muted" | "white";

export type LoadingSpinnerProps = {
  size?: SpinnerSize;
  color?: SpinnerColor;
  label?: string;

  className?: string;
};

export function LoadingSpinner({
  size = "md",
  color = "primary",
  label,
  className,
}: LoadingSpinnerProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 900,
        easing: Easing.linear,
      }),
      -1,
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const sizeMap: Record<SpinnerSize, number> = {
    xs: 16,
    sm: 22,
    md: 32,
    lg: 48,
  };

  const colorMap: Record<SpinnerColor, string> = {
    primary: tokens.colors.primary.DEFAULT,
    muted: tokens.colors.neutral.iconMuted,
    white: tokens.colors.neutral.surface,
  };

  const dimension = sizeMap[size];
  const strokeWidth = Math.max(2, dimension * 0.1);

  return (
    <View className={cn("items-center justify-center", className)}>
      <AnimatedView style={animatedStyle}>
        <Svg width={dimension} height={dimension} viewBox="0 0 50 50">
          <Circle
            cx="25"
            cy="25"
            r="20"
            stroke={colorMap[color]}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray="80 120"
            fill="none"
          />
        </Svg>
      </AnimatedView>

      {label ? (
        <Text className="mt-3 text-primary text-[14px] font-medium">
          {label}
        </Text>
      ) : null}
    </View>
  );
}

export default LoadingSpinner;
