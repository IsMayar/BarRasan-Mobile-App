// src/shared/ui/components/Tabs.tsx
import React from "react";
import {
  Pressable,
  ScrollView,
  Text as RNText,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";

export type TabsVariant = "default" | "pills" | "segmented";

export type TabItem<T extends string = string> = {
  label: string;
  value: T;
  icon?: React.ReactNode;
  disabled?: boolean;
  testID?: string;
};

export type TabsProps<T extends string = string> = {
  items: TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
  variant?: TabsVariant;
  scrollable?: boolean;
  fullWidth?: boolean;
  className?: string;
  itemClassName?: string;
  testID?: string;
};

function getRootClass(variant: TabsVariant, className?: string) {
  if (variant === "segmented") {
    return cn(
      "w-full rounded-2xl border border-border bg-surface p-1",
      className,
    );
  }

  if (variant === "pills") {
    return cn("w-full", className);
  }

  return cn("w-full border-b border-border", className);
}

function getRowStyle(
  variant: TabsVariant,
  scrollable: boolean,
): StyleProp<ViewStyle> {
  if (variant === "default") {
    return {
      flexDirection: "row",
      alignItems: "center",
      columnGap: 22,
      flexWrap: "nowrap",
    };
  }

  if (variant === "pills") {
    return {
      flexDirection: "row",
      alignItems: "center",
      columnGap: 8,
      flexWrap: "nowrap",
      flexGrow: scrollable ? 0 : 1,
    };
  }

  return {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 4,
    flex: 1,
    flexWrap: "nowrap",
  };
}

function getTextStyle(selected: boolean, variant: TabsVariant): TextStyle {
  const selectedTextColor =
    variant === "pills" || variant === "segmented"
      ? tokens.colors.neutral.surface
      : tokens.colors.primary.DEFAULT;

  return {
    fontFamily: tokens.typography.fontFamily.body,
    fontSize: 14,
    fontWeight: selected ? "700" : "500",
    color: selected ? selectedTextColor : tokens.colors.neutral.muted,
    includeFontPadding: false,
    lineHeight: 18,
  };
}

export function Tabs<T extends string = string>({
  items,
  value,
  onChange,
  variant = "default",
  scrollable = true,
  fullWidth = true,
  className,
  itemClassName,
  testID,
}: TabsProps<T>) {
  const shouldScroll = scrollable && variant !== "segmented";

  const content = (
    <View style={getRowStyle(variant, shouldScroll)}>
      {items.map((item) => {
        const selected = item.value === value;

        return (
          <TabButton
            key={item.value}
            item={item}
            selected={selected}
            onPress={() => onChange(item.value)}
            variant={variant}
            fullWidth={!shouldScroll && fullWidth}
            scrollable={shouldScroll}
            itemClassName={itemClassName}
          />
        );
      })}
    </View>
  );

  return (
    <View testID={testID} className={getRootClass(variant, className)}>
      {shouldScroll ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          bounces
          alwaysBounceHorizontal
          directionalLockEnabled
          overScrollMode="never"
          contentContainerStyle={{
            paddingLeft: 0,
            paddingRight: 16,
            paddingVertical: variant === "pills" ? 2 : 0,
            alignItems: "center",
          }}
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </View>
  );
}

function TabButton<T extends string>({
  item,
  selected,
  onPress,
  variant,
  fullWidth,
  scrollable,
  itemClassName,
}: {
  item: TabItem<T>;
  selected: boolean;
  onPress: () => void;
  variant: TabsVariant;
  fullWidth: boolean;
  scrollable: boolean;
  itemClassName?: string;
}) {
  const disabled = Boolean(item.disabled);

  if (variant === "default") {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        testID={item.testID}
        accessibilityRole="button"
        accessibilityState={{ selected, disabled }}
        className={cn(
          "pb-3",
          disabled ? "opacity-50" : "active:opacity-85",
          itemClassName,
        )}
        style={{ flexShrink: 0 }}
      >
        <RNText numberOfLines={1} style={getTextStyle(selected, variant)}>
          {item.label}
        </RNText>

        <View
          className={cn(
            "mt-2 h-[2px] rounded-full",
            selected ? "w-5 bg-primary" : "w-5 bg-transparent",
          )}
        />
      </Pressable>
    );
  }

  if (variant === "pills") {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        testID={item.testID}
        accessibilityRole="button"
        accessibilityState={{ selected, disabled }}
        className={cn(
          "h-10 items-center justify-center rounded-full border px-4",
          selected ? "border-primary bg-primary" : "border-border bg-surface",
          disabled ? "opacity-50" : "active:opacity-85",
          itemClassName,
        )}
        style={{
          flexDirection: "row",
          columnGap: 8,
          minWidth: scrollable ? 64 : undefined,
          flex: fullWidth ? 1 : undefined,
          flexShrink: 0,
        }}
      >
        {item.icon ? <View>{item.icon}</View> : null}

        <RNText
          numberOfLines={1}
          ellipsizeMode="tail"
          style={getTextStyle(selected, variant)}
        >
          {item.label}
        </RNText>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={item.testID}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      className={cn(
        "h-10 items-center justify-center rounded-2xl px-4",
        fullWidth ? "flex-1" : "",
        selected ? "bg-primary" : "bg-transparent",
        disabled ? "opacity-50" : "active:opacity-85",
        itemClassName,
      )}
      style={{
        flexDirection: "row",
        columnGap: 8,
        flexShrink: 0,
      }}
    >
      {item.icon ? <View>{item.icon}</View> : null}

      <RNText
        numberOfLines={1}
        ellipsizeMode="tail"
        style={getTextStyle(selected, variant)}
      >
        {item.label}
      </RNText>
    </Pressable>
  );
}

export default Tabs;
