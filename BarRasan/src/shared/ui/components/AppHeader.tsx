// src/shared/ui/components/AppHeader.tsx
import React, { useCallback } from "react";
import {
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
  I18nManager,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "./Text";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";

const NAV_SLOT_FALLBACK = 44;

export type AppHeaderVariant = "default" | "auth" | "centered";

export type AppHeaderProps = {
  title?: string;
  subtitle?: string;
  logo?: React.ReactNode;
  onBack?: () => void;
  onBackFallback?: () => void;
  leading?: React.ReactNode;
  leftSlot?: React.ReactNode;
  rightSlot?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  className?: string;
  contentClassName?: string;
  leftClassName?: string;
  rightClassName?: string;
  centerClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  dividerClassName?: string;
  backButtonClassName?: string;
  variant?: AppHeaderVariant;
  divider?: boolean;
  backgroundColor?: string;
  safeArea?: boolean;
  safeAreaTopExtra?: number;
  autoBack?: boolean;
  showBackButton?: boolean;
  backAccessibilityLabel?: string;
};

export function AppHeader({
  title,
  subtitle,
  logo,
  onBack,
  onBackFallback,
  leading,
  leftSlot,
  rightSlot,
  style,
  className,
  contentClassName,
  leftClassName,
  rightClassName,
  centerClassName,
  titleClassName,
  subtitleClassName,
  dividerClassName,
  backButtonClassName,
  variant = "default",
  divider = true,
  backgroundColor,
  safeArea = true,
  safeAreaTopExtra = 0,
  autoBack = false,
  showBackButton,
  backAccessibilityLabel = "Go back",
}: AppHeaderProps): React.JSX.Element {
  const insets = useSafeAreaInsets();

  const navSlotW = NAV_SLOT_FALLBACK;
  const bg = backgroundColor ?? tokens.colors.neutral.surface;
  const topPad = safeArea ? insets.top + safeAreaTopExtra : 0;

  const resolvedShowBackButton =
    typeof showBackButton === "boolean"
      ? showBackButton
      : typeof onBack === "function"
        ? true
        : autoBack;

  const handleBack = useCallback(() => {
    if (onBack) {
      onBack();
      return;
    }

    onBackFallback?.();
  }, [onBack, onBackFallback]);

  const BackButton = () => (
    <Pressable
      onPress={handleBack}
      hitSlop={10}
      className={cn(
        "h-6 w-6 items-center justify-center rounded-full active:opacity-80",
        backButtonClassName,
      )}
      accessibilityRole="button"
      accessibilityLabel={backAccessibilityLabel}
    >
      <Ionicons
        name={I18nManager.isRTL ? "chevron-forward" : "chevron-back"}
        size={22}
        color={tokens.colors.neutral.text}
      />
    </Pressable>
  );

  const Left = () => (
    <View
      style={{ width: navSlotW }}
      className={cn("items-center justify-center", leftClassName)}
    >
      {leftSlot ? leftSlot : resolvedShowBackButton ? <BackButton /> : null}
    </View>
  );

  const Right = () => (
    <View
      style={{ width: navSlotW }}
      className={cn("items-center justify-center", rightClassName)}
    >
      {rightSlot ? (
        <View className="items-center justify-center">{rightSlot}</View>
      ) : null}
    </View>
  );

  const Divider = () =>
    divider ? (
      <View className={cn("h-[1px] w-full bg-border", dividerClassName)} />
    ) : null;

  const Root = ({ children }: { children: React.ReactNode }) => (
    <View
      style={[{ backgroundColor: bg, paddingTop: topPad }, style]}
      className={cn("w-full", className)}
    >
      {children}
    </View>
  );

  if (variant === "centered") {
    return (
      <Root>
        <View
          className={cn(
            "w-full items-center justify-between pb-2",
            contentClassName,
          )}
          style={{ flexDirection: "row" }}
        >
          <Left />

          <View
            pointerEvents="box-none"
            className={cn(
              "flex-1 items-center justify-center px-2",
              centerClassName,
            )}
          >
            <Text
              numberOfLines={1}
              className={cn(
                "text-center text-[16px] font-black text-text",
                titleClassName,
              )}
            >
              {title}
            </Text>

            {subtitle ? (
              <Text
                numberOfLines={2}
                className={cn(
                  "mt-1 text-center text-[13px] text-muted",
                  subtitleClassName,
                )}
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          <Right />
        </View>

        <Divider />
      </Root>
    );
  }

  if (variant === "default") {
    return (
      <Root>
        <View
          className={cn(
            "w-full items-center justify-between pb-2",
            contentClassName,
          )}
          style={{ flexDirection: "row" }}
        >
          <Left />

          <View
            pointerEvents="box-none"
            className={cn("flex-1 justify-center px-2 py-3", centerClassName)}
          >
            {leading ? (
              <View
                className="w-full items-center"
                style={{ flexDirection: "row" }}
              >
                <View className="items-center justify-center">{leading}</View>

                <View className="flex-1" style={{ marginStart: 10 }}>
                  <Text
                    numberOfLines={1}
                    className={cn(
                      "text-[16px] font-black text-text",
                      titleClassName,
                    )}
                  >
                    {title}
                  </Text>

                  {subtitle ? (
                    <Text
                      numberOfLines={2}
                      className={cn(
                        "mt-1 text-[13px] text-muted",
                        subtitleClassName,
                      )}
                    >
                      {subtitle}
                    </Text>
                  ) : null}
                </View>
              </View>
            ) : (
              <View className="w-full">
                <Text
                  numberOfLines={1}
                  className={cn(
                    "text-[16px] font-black text-text",
                    titleClassName,
                  )}
                >
                  {title}
                </Text>

                {subtitle ? (
                  <Text
                    numberOfLines={2}
                    className={cn(
                      "mt-1 text-[13px] text-muted",
                      subtitleClassName,
                    )}
                  >
                    {subtitle}
                  </Text>
                ) : null}
              </View>
            )}
          </View>

          <Right />
        </View>

        <Divider />
      </Root>
    );
  }

  return (
    <Root>
      <View className={cn("w-full items-center", contentClassName)}>
        {logo ? (
          <View className="items-center justify-center">{logo}</View>
        ) : null}

        <View className={cn("w-full items-center px-4", centerClassName)}>
          <Text
            numberOfLines={1}
            className={cn(
              "text-center text-[18px] font-black text-text",
              titleClassName,
            )}
          >
            {title}
          </Text>

          {subtitle ? (
            <Text
              numberOfLines={2}
              className={cn(
                "mt-1 text-center text-[13px] text-muted",
                subtitleClassName,
              )}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      <Divider />
    </Root>
  );
}

export default AppHeader;
