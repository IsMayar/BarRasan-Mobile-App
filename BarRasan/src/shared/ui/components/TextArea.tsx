// src/shared/ui/components/TextArea.tsx
import React, { useMemo, useState } from "react";
import {
  I18nManager,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from "react-native";

import { tokens } from "../../../theme/tokens";
import { cn } from "../../utils/cn";
import Text from "./Text";

export type TextAreaProps = Omit<
  RNTextInputProps,
  "multiline" | "placeholderTextColor"
> & {
  label?: string;
  helperText?: string;
  errorText?: string;
  state?: "default" | "valid" | "invalid";
  disabled?: boolean;
  minHeight?: number;
  containerClassName?: string;
  inputClassName?: string;
};

export function TextArea({
  label,
  helperText,
  errorText,
  state = "default",
  disabled = false,
  minHeight = 120,
  containerClassName,
  inputClassName,
  editable,
  onFocus,
  onBlur,
  style,
  ...rest
}: TextAreaProps) {
  const [focused, setFocused] = useState(false);
  const isDisabled = disabled || editable === false;

  const borderCls = useMemo(() => {
    if (isDisabled) return "border border-border bg-neutral-light";
    if (state === "invalid") return "border border-danger bg-danger-light/20";
    if (state === "valid") return "border border-success bg-success-light/30";
    if (focused) return "border border-primary bg-primary-lighter";
    return "border border-border bg-surface";
  }, [isDisabled, state, focused]);

  const helperColorCls = useMemo(() => {
    if (state === "invalid" && errorText) return "text-danger";
    if (state === "valid") return "text-success";
    return "text-muted";
  }, [state, errorText]);

  return (
    <View className={cn("w-full", containerClassName)}>
      {label ? (
        <Text className="mb-2 font-body text-[13px] font-bold text-text">
          {label}
        </Text>
      ) : null}

      <View
        className={cn("rounded-2xl px-4 py-3", borderCls)}
        style={{ minHeight }}
      >
        <RNTextInput
          multiline
          textAlignVertical="top"
          editable={!isDisabled}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          placeholderTextColor={tokens.colors.neutral.iconMuted}
          selectionColor={tokens.colors.primary.DEFAULT}
          cursorColor={tokens.colors.primary.DEFAULT}
          underlineColorAndroid="transparent"
          className={cn(
            "font-body text-[14px] leading-6 text-text",
            isDisabled && "text-muted",
            inputClassName,
          )}
          style={[
            {
              minHeight: Math.max(minHeight - 24, 80),
              padding: 0,
              textAlign: I18nManager.isRTL ? "right" : "left",
              writingDirection: I18nManager.isRTL ? "rtl" : "ltr",
              color: isDisabled
                ? tokens.colors.neutral.muted
                : tokens.colors.neutral.text,
            },
            style,
          ]}
          {...rest}
        />
      </View>

      {state === "invalid" && errorText ? (
        <Text className={cn("mt-2 font-body text-[12px]", helperColorCls)}>
          {errorText}
        </Text>
      ) : helperText ? (
        <Text className={cn("mt-2 font-body text-[12px]", helperColorCls)}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

export default TextArea;
