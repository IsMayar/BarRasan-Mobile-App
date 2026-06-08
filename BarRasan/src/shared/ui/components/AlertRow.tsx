// src/shared/ui/components/AlertRow.tsx
import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { tokens } from "../../../theme/tokens";
import Avatar from "./Avatar";
import Badge from "./Badge";
import { Text } from "./Text";
import Button from "./Button";

export type AlertType =
  | "message"
  | "price_drop"
  | "liked"
  | "order"
  | "follower"
  | "review";

export type AlertRowItem = {
  id: string;
  type: AlertType;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
  imageUrl?: string;
  name?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  iconBg?: string;
  showMarkRead?: boolean;
  showActions?: boolean;
};

type AlertRowProps = {
  item: AlertRowItem;
  onDismiss?: (id: string) => void;
  onMarkRead?: (id: string) => void;
  onView?: (id: string) => void;
};

function getFirstName(name?: string) {
  if (!name) return undefined;
  return name.trim().split(" ")[0];
}

export default function AlertRow({
  item,
  onDismiss,
  onMarkRead,
  onView,
}: AlertRowProps) {
  const firstName = getFirstName(item.name);
  const hasAvatar = !!item.imageUrl || !!item.name;

  return (
    <View className="border-b border-border bg-surface px-4 py-2.5">
      <View className="flex-row items-start">
        {hasAvatar ? (
          <Avatar
            src={item.imageUrl}
            name={firstName}
            fallback={firstName?.charAt(0).toUpperCase()}
            sizePx={54}
            className="bg-icon-muted"
          />
        ) : (
          <View
            className="h-[54px] w-[54px] items-center justify-center rounded-full"
            style={{
              backgroundColor:
                item.iconBg ?? tokens.colors.status.neutral.light,
            }}
          >
            <Ionicons
              name={item.iconName ?? "notifications-outline"}
              size={24}
              color={item.iconColor ?? tokens.colors.status.info.DEFAULT}
            />
          </View>
        )}

        <View className="flex-1" style={{ marginStart: 12 }}>
          <View className="flex-row items-start justify-between">
            <View className="flex-1" style={{ paddingEnd: 8 }}>
              <Text className="font-body text-[16px] font-medium text-text">
                {item.title}
              </Text>
              <Text className="mt-1 font-body text-[14px] leading-5 text-muted">
                {item.message}
              </Text>
            </View>
            <View
              className="h-3 w-3"
              style={{
                marginStart: 8,
                backgroundColor: item.unread
                  ? tokens.colors.primary.DEFAULT
                  : "transparent",
                borderRadius: tokens.radius.full,
              }}
            />
          </View>

          <View className="mt-2 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons
                name="time-outline"
                size={16}
                color={tokens.colors.neutral.muted}
              />
              <Text
                className="font-body text-[14px] text-muted"
                style={{ marginStart: 6 }}
              >
                {item.time}
              </Text>
            </View>

            <View className="flex-row items-center">
              {item.showMarkRead ? (
                <Pressable
                  onPress={() => onMarkRead?.(item.id)}
                  style={{ marginEnd: 8 }}
                  accessibilityRole="button"
                >
                  <Badge
                    label="Mark read"
                    variant="info"
                    size="sm"
                    className="rounded-xl bg-[#EEF4FF] px-3 py-1.5"
                    textClassName="text-[13px] font-medium text-primary"
                  />
                </Pressable>
              ) : null}
              <Pressable
                onPress={() => onDismiss?.(item.id)}
                accessibilityRole="button"
                className="h-8 w-8 items-center justify-center"
              >
                <Ionicons
                  name="close"
                  size={22}
                  color={tokens.colors.neutral.iconMuted}
                />
              </Pressable>
            </View>
          </View>

          {item.showActions ? (
            <View className="mt-2.5 flex-row gap-1.5">
              <Button
                label="View"
                size="sm"
                onPress={() => onView?.(item.id)}
                className="flex-1 rounded-[14px] bg-primary"
                textClassName="text-[14px] font-medium text-white"
              />
              <Button
                label="Dismiss"
                size="sm"
                variant="outline"
                onPress={() => onDismiss?.(item.id)}
                className="flex-1 rounded-[14px] border-0"
                style={{ backgroundColor: tokens.colors.status.neutral.light }}
                textClassName="text-[14px] font-medium text-text"
              />
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}
