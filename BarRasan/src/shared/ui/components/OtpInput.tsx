// src/shared/ui/components/OtpInput.tsx
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Pressable,
  TextInput as RNTextInput,
  View,
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
} from "react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";

export type OtpInputState = "default" | "valid" | "invalid";

export type OtpInputHandle = {
  focus: () => void;
  blur: () => void;
  clear: () => void;
};

export type OtpInputProps = {
  label?: string;
  length?: number;
  value: string;
  onChange: (next: string) => void;
  onComplete?: (code: string) => void;
  state?: OtpInputState;
  disabled?: boolean;
  secureTextEntry?: boolean;
  accessibilityLabel?: string;
  className?: string;
  boxClassName?: string;
  testID?: string;
};

const ONLY_DIGITS_RE = /\D/g;

function cleanOtp(value: string, length: number) {
  return value.replace(ONLY_DIGITS_RE, "").slice(0, length);
}

export const OtpInput = forwardRef<OtpInputHandle, OtpInputProps>(
  (
    {
      label,
      length = 6,
      value,
      onChange,
      onComplete,
      state = "default",
      disabled = false,
      secureTextEntry = false,
      accessibilityLabel,
      className,
      boxClassName,
      testID,
    },
    ref,
  ) => {
    const inputsRef = useRef<Array<RNTextInput | null>>([]);

    const cleanValue = useMemo(
      () => cleanOtp(value ?? "", length),
      [value, length],
    );

    const digits = useMemo(() => {
      return Array.from({ length }, (_, index) => cleanValue[index] ?? "");
    }, [cleanValue, length]);

    const focusIndex = useCallback(
      (index: number) => {
        const nextIndex = Math.max(0, Math.min(index, length - 1));

        requestAnimationFrame(() => {
          inputsRef.current[nextIndex]?.focus?.();
        });
      },
      [length],
    );

    const focusFirstEmpty = useCallback(() => {
      const firstEmptyIndex = digits.findIndex((digit) => digit.length === 0);
      focusIndex(firstEmptyIndex === -1 ? length - 1 : firstEmptyIndex);
    }, [digits, focusIndex, length]);

    const clearAll = useCallback(() => {
      onChange("");
      focusIndex(0);
    }, [focusIndex, onChange]);

    useImperativeHandle(
      ref,
      () => ({
        focus: focusFirstEmpty,
        blur: () => inputsRef.current.forEach((input) => input?.blur?.()),
        clear: clearAll,
      }),
      [clearAll, focusFirstEmpty],
    );

    const emitChange = useCallback(
      (nextValue: string) => {
        const next = cleanOtp(nextValue, length);

        onChange(next);

        if (next.length === length) {
          onComplete?.(next);
        }
      },
      [length, onChange, onComplete],
    );

    const setAt = useCallback(
      (index: number, digit: string) => {
        const nextDigits = [...digits];
        nextDigits[index] = cleanOtp(digit, 1);

        const next = nextDigits.join("").slice(0, length);
        emitChange(next);
      },
      [digits, emitChange, length],
    );

    const handleChangeText = useCallback(
      (index: number, text: string) => {
        if (disabled) return;

        const nextText = cleanOtp(text, length);

        if (nextText.length > 1) {
          emitChange(nextText);
          focusIndex(Math.min(nextText.length, length - 1));
          return;
        }

        setAt(index, nextText);

        if (nextText.length === 1 && index < length - 1) {
          focusIndex(index + 1);
        }
      },
      [disabled, emitChange, focusIndex, length, setAt],
    );

    const handleKeyPress = useCallback(
      (
        index: number,
        event: NativeSyntheticEvent<TextInputKeyPressEventData>,
      ) => {
        if (disabled) return;

        if (event.nativeEvent.key !== "Backspace") return;

        if (digits[index]) {
          setAt(index, "");
          return;
        }

        if (index > 0) {
          focusIndex(index - 1);
          setAt(index - 1, "");
        }
      },
      [digits, disabled, focusIndex, setAt],
    );

    const borderCls = useMemo(() => {
      if (disabled) return "border border-border bg-neutral-light";
      if (state === "invalid") return "border border-danger bg-surface";
      if (state === "valid") return "border border-success bg-surface";

      return "border border-border bg-surface";
    }, [disabled, state]);

    const activeBorderCls = useMemo(() => {
      if (disabled) return "border border-border bg-neutral-light";
      if (state === "invalid") return "border border-danger bg-surface";
      if (state === "valid") return "border border-success bg-surface";

      return "border border-primary bg-surface";
    }, [disabled, state]);

    return (
      <View className={cn("w-full", className)}>
        {label ? (
          <Text className="mb-3 font-body text-[12px] font-medium text-text">
            {label}
          </Text>
        ) : null}

        <View
          testID={testID}
          className="flex-row justify-start"
          style={{ gap: 12 }}
        >
          {digits.map((digit, index) => (
            <OtpCell
              key={index}
              digit={digit}
              total={length}
              disabled={disabled}
              secureTextEntry={secureTextEntry}
              borderCls={borderCls}
              activeBorderCls={activeBorderCls}
              boxClassName={boxClassName}
              setRef={(input: RNTextInput | null) => {
                inputsRef.current[index] = input;
              }}
              onPress={() => focusIndex(index)}
              onChangeText={(text) => handleChangeText(index, text)}
              onKeyPress={(event) => handleKeyPress(index, event)}
              accessibilityLabel={
                accessibilityLabel
                  ? `${accessibilityLabel} digit ${index + 1} of ${length}`
                  : undefined
              }
            />
          ))}
        </View>
      </View>
    );
  },
);

OtpInput.displayName = "OtpInput";

function OtpCell({
  digit,
  total,
  disabled,
  secureTextEntry,
  borderCls,
  activeBorderCls,
  boxClassName,
  setRef,
  onPress,
  onChangeText,
  onKeyPress,
  accessibilityLabel,
}: {
  digit: string;
  total: number;
  disabled: boolean;
  secureTextEntry: boolean;
  borderCls: string;
  activeBorderCls: string;
  boxClassName?: string;
  setRef: (ref: RNTextInput | null) => void;
  onPress: () => void;
  onChangeText: (text: string) => void;
  onKeyPress: (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => void;
  accessibilityLabel?: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={cn(
        "h-12 w-12 items-center justify-center rounded-2xl",
        focused ? activeBorderCls : borderCls,
        disabled ? "opacity-70" : "active:opacity-95",
        boxClassName,
      )}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={
        accessibilityLabel ? `Enter a digit (${total} digits total)` : undefined
      }
    >
      <RNTextInput
        ref={setRef}
        value={digit}
        onChangeText={onChangeText}
        onKeyPress={onKeyPress}
        editable={!disabled}
        keyboardType="number-pad"
        inputMode="numeric"
        returnKeyType="done"
        maxLength={1}
        selectTextOnFocus
        secureTextEntry={secureTextEntry}
        textContentType="oneTimeCode"
        autoComplete="sms-otp"
        importantForAutofill="yes"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder=""
        placeholderTextColor={tokens.colors.neutral.iconMuted}
        className={cn(
          "h-full w-full text-center font-body text-[16px] text-text",
          disabled && "text-muted",
        )}
        style={{
          writingDirection: "ltr",
          textAlign: "center",
          includeFontPadding: false,
        }}
      />
    </Pressable>
  );
}

export default OtpInput;
