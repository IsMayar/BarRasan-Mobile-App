// src/shared/ui/components/PhoneInput.tsx
import React, { useMemo, useState } from "react";
import {
  Pressable,
  TextInput as RNTextInput,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import { Text } from "./Text";

export type PhoneInputProps = {
  label?: string;
  countryCode: string;
  flag?: string;
  onPressCountry?: () => void;
  countryPickerA11yLabel?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  inputA11yLabel?: string;
  disabled?: boolean;
  errorText?: string;
  helperText?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export function PhoneInput({
  label,
  countryCode,
  flag = "🇦🇫",
  onPressCountry,
  countryPickerA11yLabel,
  value,
  onChangeText,
  placeholder = "7XXXXXXXX",
  inputA11yLabel,
  disabled = false,
  errorText,
  helperText,
  className,
  style,
}: PhoneInputProps) {
  const [focused, setFocused] = useState(false);
  const countryDisabled = disabled || !onPressCountry;

  const hasLabel = typeof label === "string" && label.length > 0;

  const borderCls = useMemo(() => {
    if (disabled) return "border-border bg-neutral-light";
    if (errorText) return "border-danger bg-surface";
    if (focused) return "border-primary bg-surface";
    return "border-border bg-surface";
  }, [disabled, errorText, focused]);

  const iconColor = useMemo(() => {
    if (disabled) return tokens.colors.neutral.iconMuted;
    if (errorText) return tokens.colors.status.error.DEFAULT;
    if (focused) return tokens.colors.primary.DEFAULT;
    return tokens.colors.neutral.iconMuted;
  }, [disabled, errorText, focused]);

  return (
    <View className={cn("w-full", className)} style={style}>
      {hasLabel ? (
        <Text className="mb-2 font-body text-[13px] font-bold text-text">
          {label}
        </Text>
      ) : null}

      <View
        className="w-full flex-row items-stretch"
        style={{ direction: "ltr" }}
      >
        <Pressable
          onPress={countryDisabled ? undefined : onPressCountry}
          disabled={countryDisabled}
          accessibilityRole={countryDisabled ? undefined : "button"}
          accessibilityLabel={
            countryDisabled ? undefined : countryPickerA11yLabel
          }
          className={cn(
            "h-12 min-w-[96px] flex-row items-center justify-center rounded-2xl border px-3",
            borderCls,
            countryDisabled && "opacity-60",
          )}
          style={({ pressed }) => [
            { marginRight: 8 },
            pressed && !countryDisabled
              ? ({ opacity: 0.9 } as ViewStyle)
              : undefined,
          ]}
        >
          <Text className="text-[17px]">{flag}</Text>

          <Text
            className="mx-2 font-body text-[14px] font-semibold text-text"
            direction="ltr"
          >
            {countryCode}
          </Text>

          {onPressCountry ? (
            <Ionicons name="chevron-down" size={16} color={iconColor} />
          ) : null}
        </Pressable>

        <View
          className={cn(
            "h-12 flex-1 flex-row items-center rounded-2xl border px-4",
            borderCls,
            disabled && "opacity-60",
          )}
        >
          <Ionicons name="call-outline" size={18} color={iconColor} />

          <RNTextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor={tokens.colors.neutral.iconMuted}
            keyboardType="phone-pad"
            editable={!disabled}
            accessibilityLabel={inputA11yLabel ?? label}
            autoCorrect={false}
            autoCapitalize="none"
            textContentType="telephoneNumber"
            autoComplete="tel"
            returnKeyType="done"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={cn(
              "flex-1 font-body text-[15px]",
              disabled ? "text-muted" : "text-text",
            )}
            style={{
              marginLeft: 10,
              textAlign: "left",
              writingDirection: "ltr",
            }}
          />
        </View>
      </View>

      {errorText ? (
        <Text className="mt-2 font-body text-[12px] text-danger">
          {errorText}
        </Text>
      ) : helperText ? (
        <Text className="mt-2 font-body text-[12px] text-muted">
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

export default PhoneInput;
