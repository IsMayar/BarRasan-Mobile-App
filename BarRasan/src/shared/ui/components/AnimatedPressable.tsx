// src/shared/ui/components/AnimatedPressable.tsx
import React from "react";
import type { ViewStyle } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

export type AnimatedPressableProps = {
  children: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  className?: string;
  style?: ViewStyle;
  pressedScale?: number;
};

export function AnimatedPressable({
  children,
  onPress,
  disabled = false,
  className,
  style,
  pressedScale = 0.96,
}: AnimatedPressableProps) {
  const scale = useSharedValue(1);

  const tapGesture = Gesture.Tap()
    .enabled(!disabled)
    .onBegin(() => {
      scale.value = withSpring(pressedScale, {
        damping: 14,
        stiffness: 260,
      });
    })
    .onFinalize(() => {
      scale.value = withSpring(1, {
        damping: 14,
        stiffness: 260,
      });

      if (onPress) {
        runOnJS(onPress)();
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View
        className={className}
        style={[style, animatedStyle, disabled ? { opacity: 0.5 } : null]}
      >
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

export default AnimatedPressable;
