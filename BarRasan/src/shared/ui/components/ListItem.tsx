// src/shared/ui/components/ListItem.tsx
import React from "react";
import { Pressable, View, I18nManager } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type ListItemProps = {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  amount?: string;
  badge?: React.ReactNode;
  right?: React.ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  showChevron?: boolean;
  showDivider?: boolean;
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  amountClassName?: string;
  iconContainerClassName?: string;
  chevronColor?: string;
  testID?: string;
};

export function ListItem({
  title,
  subtitle,
  icon,
  amount,
  badge,
  right,
  onPress,
  disabled = false,
  showChevron = true,
  showDivider = false,
  className,
  titleClassName,
  subtitleClassName,
  amountClassName,
  iconContainerClassName,
  chevronColor = tokens.colors.primary.DEFAULT,
  testID,
}: ListItemProps): React.JSX.Element {
  const hasTrailing = Boolean(amount || badge || right || showChevron);

  return (
    <View>
      <Pressable
        testID={testID}
        onPress={onPress}
        disabled={disabled}
        accessibilityRole={onPress ? "button" : undefined}
        className={cn("px-4 py-4", disabled && "opacity-60", className)}
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
          {icon ? (
            <View
              className={cn(
                "h-10 w-10 items-center justify-center rounded-xl bg-primary-light",
                iconContainerClassName,
              )}
              style={{ marginEnd: 12 }}
            >
              {icon}
            </View>
          ) : null}

          <View style={{ flex: 1 }}>
            <Text
              numberOfLines={1}
              className={cn(
                "font-body text-[15px] font-medium text-text",
                titleClassName,
              )}
            >
              {title}
            </Text>

            {subtitle ? (
              <Text
                numberOfLines={1}
                className={cn(
                  "mt-1 font-body text-[13px] text-muted",
                  subtitleClassName,
                )}
              >
                {subtitle}
              </Text>
            ) : null}
          </View>
        </View>

        {hasTrailing ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginStart: 12,
              flexShrink: 0,
            }}
          >
            {amount ? (
              <Text
                className={cn(
                  "font-body text-[14px] font-medium text-text",
                  amountClassName,
                )}
                style={{ marginEnd: badge || right || showChevron ? 8 : 0 }}
              >
                {amount}
              </Text>
            ) : null}

            {badge ? (
              <View style={{ marginEnd: right || showChevron ? 8 : 0 }}>
                {badge}
              </View>
            ) : null}

            {right ? (
              <View style={{ marginEnd: showChevron ? 8 : 0 }}>{right}</View>
            ) : null}

            {showChevron ? (
              <Ionicons
                name={I18nManager.isRTL ? "chevron-back" : "chevron-forward"}
                size={18}
                color={chevronColor}
              />
            ) : null}
          </View>
        ) : null}
      </Pressable>

      {showDivider ? <View className="mx-4 h-px bg-border" /> : null}
    </View>
  );
}

export default ListItem;
