// src/shared/ui/components/AnimatedSection.tsx
import React, { useEffect } from "react";
import type { ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export type AnimatedSectionProps = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: ViewStyle;
};

export function AnimatedSection({
  children,
  delay = 0,
  className,
  style,
}: AnimatedSectionProps) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(18);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 260 }));

    translateY.value = withDelay(
      delay,
      withSpring(0, {
        damping: 16,
        stiffness: 170,
      }),
    );
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View className={className} style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

export default AnimatedSection;
