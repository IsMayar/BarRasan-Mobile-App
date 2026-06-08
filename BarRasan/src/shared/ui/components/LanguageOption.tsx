// src/shared/ui/components/LanguageOption.tsx
import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

interface LanguageOptionProps {
  label: string;
  nativeLabel?: string;
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  testID?: string;
}

export const LanguageOption: React.FC<LanguageOptionProps> = ({
  label,
  nativeLabel,
  selected,
  onSelect,
  disabled = false,
  testID,
}) => {
  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onSelect}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled }}
      hitSlop={10}
      className={cn(
        "w-full flex-row items-center justify-between rounded-2xl px-4 py-2",
        "border",
        selected
          ? "border-primary bg-primary-light"
          : "border-border bg-surface",
        disabled && "opacity-50",
      )}
      style={{
        shadowColor: tokens.shadows.card.shadowColor,
        shadowOpacity: selected ? tokens.shadows.card.shadowOpacity : 0.04,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 2 },
        elevation: selected ? 3 : 1,
      }}
    >
      {/* LEFT CONTENT */}
      <View className="flex-row items-center flex-1">
        {/* ICON */}
        <View
          className={cn(
            "h-10 w-10 items-center justify-center rounded-xl",
            selected ? "bg-primary/10" : "bg-neutral-light",
          )}
        >
          <Ionicons
            name="globe-outline"
            size={20}
            color={
              selected
                ? tokens.colors.primary.DEFAULT
                : tokens.colors.status.neutral.DEFAULT
            }
          />
        </View>

        {/* TEXTS */}
        <View className="ms-3 flex-1">
          <Text
            numberOfLines={1}
            className={cn(
              "text-[15px]",
              selected ? "font-semibold text-primary" : "text-text",
            )}
          >
            {label}
          </Text>

          {nativeLabel ? (
            <Text numberOfLines={1} className="mt-1 text-[13px] text-muted">
              {nativeLabel}
            </Text>
          ) : null}
        </View>
      </View>

      {/* RIGHT CHECK */}
      {selected ? (
        <View className="h-6 w-6 items-center justify-center rounded-full bg-primary">
          <Ionicons
            name="checkmark"
            size={14}
            color={tokens.colors.neutral.surface}
          />
        </View>
      ) : (
        <View className="h-6 w-6 rounded-full border-2 border-border" />
      )}
    </Pressable>
  );
};

export default LanguageOption;
