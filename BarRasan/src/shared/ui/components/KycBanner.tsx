// src/shared/ui/components/KycBanner.tsx
import React from "react";
import {
  Pressable,
  useWindowDimensions,
  View,
  type ViewProps,
} from "react-native";
import { ShieldCheck } from "lucide-react-native";
import { useTranslation } from "react-i18next";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

type KycBannerProps = ViewProps & {
  title?: string;
  subtitle?: string;
  actionLabel?: string;
  onPress?: () => void;
  className?: string;
};

export function KycBanner({
  title,
  subtitle,
  actionLabel,
  onPress,
  className,
  ...rest
}: KycBannerProps) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();

  const compact = width < 370;

  const resolvedTitle =
    title || t("kyc.bannerTitle", { defaultValue: "Verify your account" });

  const resolvedSubtitle =
    subtitle ||
    t("kyc.bannerSubtitle", {
      defaultValue: "Complete verification to unlock all payment features.",
    });

  const resolvedActionLabel =
    actionLabel ||
    t("common.continue", {
      defaultValue: "Continue",
    });

  const Content = (
    <View
      className={cn(
        "w-full border-b border-primary/10 bg-primary px-4 py-3",
        className,
      )}
      {...rest}
    >
      <View className={compact ? "gap-3" : "flex-row items-center gap-3"}>
        <View className="flex-1 flex-row items-center gap-3">
          <View className="h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20">
            <ShieldCheck
              size={22}
              color={tokens.colors.neutral.surface}
              strokeWidth={2.4}
            />
          </View>

          <View className="min-w-0 flex-1">
            <Text
              numberOfLines={1}
              className="text-[15px] font-black text-white"
            >
              {resolvedTitle}
            </Text>

            <Text
              numberOfLines={compact ? 3 : 2}
              className="mt-0.5 text-[12px] leading-4 text-white/90"
            >
              {resolvedSubtitle}
            </Text>
          </View>
        </View>

        {onPress ? (
          <View
            className={cn(
              "shrink-0 rounded-full bg-white px-4 py-2",
              compact && "self-start",
            )}
          >
            <Text
              numberOfLines={1}
              className="text-[13px] font-bold text-primary"
            >
              {resolvedActionLabel}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );

  if (!onPress) return Content;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="active:opacity-90"
    >
      {Content}
    </Pressable>
  );
}

export default KycBanner;
