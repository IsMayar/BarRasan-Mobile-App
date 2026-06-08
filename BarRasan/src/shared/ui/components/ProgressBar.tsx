// src/shared/ui/components/ProgressBar.tsx
import React, { useEffect, useMemo, useRef } from "react";
import { Animated, View } from "react-native";

import { cn } from "../../utils/cn";
import Text from "./Text";
import { isRTL } from "../../utils/rtl";

export type ProgressBarProps = {
  value: number;
  label?: string;
  showPercentage?: boolean;
  showLabelRow?: boolean;
  className?: string;
};

function normalizeToPercent(v: number) {
  if (!Number.isFinite(v)) return 0;
  const percent = v <= 1 ? v * 100 : v;
  return Math.max(0, Math.min(100, percent));
}

export function ProgressBar({
  value,
  label,
  showPercentage = true,
  showLabelRow = true,
  className,
}: ProgressBarProps) {
  const rtl = isRTL();
  const percent = useMemo(() => normalizeToPercent(value), [value]);
  const progress = useRef(new Animated.Value(percent)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: percent,
      duration: 380,
      useNativeDriver: false,
    }).start();
  }, [percent, progress]);

  const widthInterpolated = progress.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  const shouldShowLabelRow =
    showLabelRow && (typeof label === "string" ? label.length > 0 : !!label);

  return (
    <View className={cn("w-full", className)}>
      {shouldShowLabelRow ? (
        <View
          className={cn(
            "mb-2 flex-row items-center justify-between",
            rtl && "flex-row-reverse",
          )}
        >
          <Text className="font-body text-[13px] text-muted">{label}</Text>

          {showPercentage ? (
            <Text
              className="font-body text-[13px] font-medium text-text"
              direction="ltr"
            >
              {Math.round(percent)}%
            </Text>
          ) : null}
        </View>
      ) : null}

      <View className="h-2 w-full overflow-hidden rounded-full bg-neutral-light">
        <View
          className={cn("h-full w-full", rtl ? "items-end" : "items-start")}
        >
          <Animated.View
            className="h-full rounded-full bg-primary"
            style={{ width: widthInterpolated }}
          />
        </View>
      </View>
    </View>
  );
}

export default ProgressBar;
