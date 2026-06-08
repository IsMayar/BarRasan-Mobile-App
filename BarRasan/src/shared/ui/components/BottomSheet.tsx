// src/shared/ui/components/BottomSheet.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
  useWindowDimensions,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "../../utils/cn";
import Text from "./Text";

export type BottomSheetSize = "sm" | "md" | "lg";

export type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children?: React.ReactNode;
  size?: BottomSheetSize;
  maxHeightPct?: number;
  closeOnBackdropPress?: boolean;
  showHandle?: boolean;
  enableDragToClose?: boolean;
  className?: string;
  contentClassName?: string;
  testID?: string;
};

const CLOSE_TRANSLATE_EXTRA = 96;
const DRAG_CLOSE_DISTANCE = 120;
const DRAG_CLOSE_VELOCITY = 900;

const SPRING_CONFIG = {
  damping: 22,
  stiffness: 220,
  mass: 0.9,
};

export function BottomSheet({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  maxHeightPct,
  closeOnBackdropPress = true,
  showHandle = true,
  enableDragToClose = true,
  className,
  contentClassName,
  testID,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  const { height: screenH } = useWindowDimensions();

  const [shouldRender, setShouldRender] = useState(isOpen);

  const pct = useMemo(() => {
    if (typeof maxHeightPct === "number") return maxHeightPct;
    if (size === "sm") return 0.45;
    if (size === "lg") return 0.85;
    return 0.7;
  }, [maxHeightPct, size]);

  const sheetMaxH = Math.round(screenH * pct);
  const closedTranslateY = sheetMaxH + CLOSE_TRANSLATE_EXTRA;

  const translateY = useSharedValue(closedTranslateY);
  const backdropProgress = useSharedValue(0);

  function hideAfterClose() {
    setShouldRender(false);
  }

  function requestClose() {
    onClose();
  }

  useEffect(() => {
    if (!isOpen) return;

    const subscription = BackHandler.addEventListener(
      "hardwareBackPress",
      () => {
        onClose();
        return true;
      },
    );

    return () => subscription.remove();
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);

      backdropProgress.value = withTiming(1, { duration: 180 });
      translateY.value = withSpring(0, SPRING_CONFIG);

      return;
    }

    backdropProgress.value = withTiming(0, { duration: 160 });
    translateY.value = withTiming(
      closedTranslateY,
      { duration: 190 },
      (finished) => {
        if (finished) {
          runOnJS(hideAfterClose)();
        }
      },
    );
  }, [isOpen, backdropProgress, translateY, closedTranslateY]);

  const panGesture = Gesture.Pan()
    .enabled(enableDragToClose && isOpen)
    .activeOffsetY([8, 9999])
    .failOffsetX([-20, 20])
    .onUpdate((event) => {
      translateY.value = Math.max(0, event.translationY);
    })
    .onEnd((event) => {
      const shouldClose =
        event.translationY > DRAG_CLOSE_DISTANCE ||
        event.velocityY > DRAG_CLOSE_VELOCITY;

      if (shouldClose) {
        translateY.value = withTiming(closedTranslateY, { duration: 180 });
        backdropProgress.value = withTiming(0, { duration: 160 });
        runOnJS(requestClose)();
        return;
      }

      translateY.value = withSpring(0, SPRING_CONFIG);
    });

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      backdropProgress.value,
      [0, 1],
      [0, 0.35],
      Extrapolation.CLAMP,
    ),
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  if (!shouldRender) return null;

  return (
    <View
      testID={testID}
      className="absolute inset-0 z-50"
      pointerEvents={isOpen ? "auto" : "none"}
    >
      <Animated.View
        className="absolute inset-0 bg-black"
        style={backdropStyle}
      />

      <Pressable
        className="absolute inset-0"
        onPress={closeOnBackdropPress ? onClose : undefined}
      />

      <KeyboardAvoidingView
        pointerEvents="box-none"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="absolute bottom-0 left-0 right-0"
      >
        <GestureDetector gesture={panGesture}>
          <Animated.View
            style={[
              {
                maxHeight: sheetMaxH,
                paddingBottom: Math.max(insets.bottom, 12),
              },
              sheetStyle,
            ]}
            className={cn(
              "overflow-hidden rounded-t-2xl bg-surface",
              Platform.OS === "android" ? "shadow-none" : "shadow-sm",
              className,
            )}
          >
            {showHandle ? (
              <View className="items-center py-3">
                <View className="h-1 w-11 rounded-full bg-border" />
              </View>
            ) : null}

            {(title || description) && (
              <View className="border-b border-border px-4 pb-3">
                {title ? (
                  <Text className="font-body text-[16px] font-semibold text-text">
                    {title}
                  </Text>
                ) : null}

                {description ? (
                  <Text className="mt-1 font-body text-[13px] text-muted">
                    {description}
                  </Text>
                ) : null}
              </View>
            )}

            <View className={cn("px-4 py-4", contentClassName)}>
              {children}
            </View>
          </Animated.View>
        </GestureDetector>
      </KeyboardAvoidingView>
    </View>
  );
}

export default BottomSheet;
