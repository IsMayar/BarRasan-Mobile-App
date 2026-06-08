// src/shared/ui/components/TextInput.tsx
import React, {
  forwardRef,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Pressable,
  TextInput as RNTextInput,
  View,
  type TextInputProps as RNTextInputProps,
} from "react-native";

import { cn } from "../../utils/cn";
import Text from "./Text";
import { tokens } from "../../../theme/tokens";

export type InputSize = "sm" | "md" | "lg";
export type InputState = "default" | "valid" | "invalid";

type IconLikeProps = {
  color?: string;
  size?: number;
};

export type TextInputProps = Omit<RNTextInputProps, "placeholderTextColor"> & {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onPressLeftIcon?: () => void;
  onPressRightIcon?: () => void;
  leftIconA11yLabel?: string;
  rightIconA11yLabel?: string;
  size?: InputSize;
  state?: InputState;
  disabled?: boolean;
  containerClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  testID?: string;
};

function isIconElement(
  node: React.ReactNode,
): node is React.ReactElement<IconLikeProps> {
  if (!React.isValidElement(node)) return false;

  const props = (node as React.ReactElement<any>).props;

  return props != null && typeof props === "object";
}

const AppTextInput = forwardRef<RNTextInput, TextInputProps>(
  (
    {
      label,
      helperText,
      errorText,
      leftIcon,
      rightIcon,
      onPressLeftIcon,
      onPressRightIcon,
      leftIconA11yLabel,
      rightIconA11yLabel,
      size = "md",
      state = "default",
      editable = true,
      disabled = false,
      containerClassName,
      inputWrapperClassName,
      inputClassName,
      onFocus,
      onBlur,
      testID,
      style,
      ...rest
    },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);
    const inputRef = useRef<RNTextInput>(null);
    const isDisabled = disabled || editable === false;

    useImperativeHandle(ref, () => inputRef.current as RNTextInput);

    const sizeCfg = useMemo(() => {
      switch (size) {
        case "sm":
          return {
            wrap: "h-10 rounded-2xl px-3",
            text: "text-[13px]",
            icon: 16,
          };

        case "lg":
          return {
            wrap: "h-14 rounded-2xl px-4",
            text: "text-[16px]",
            icon: 20,
          };

        default:
          return {
            wrap: "h-12 rounded-2xl px-4",
            text: "text-[14px]",
            icon: 18,
          };
      }
    }, [size]);

    const borderColor = useMemo(() => {
      if (isDisabled) return tokens.colors.neutral.border;
      if (state === "valid") return tokens.colors.status.success.DEFAULT;
      if (state === "invalid") return tokens.colors.status.error.DEFAULT;
      if (focused) return tokens.colors.primary.DEFAULT;

      return tokens.colors.neutral.border;
    }, [isDisabled, state, focused]);

    const backgroundColor = isDisabled
      ? tokens.colors.status.neutral.light
      : tokens.colors.neutral.surface;

    const inputTextCls = isDisabled ? "text-muted" : "text-text";
    const placeholderColor = tokens.colors.neutral.iconMuted;

    const iconColor = useMemo(() => {
      if (isDisabled) return tokens.colors.neutral.iconMuted;
      if (state === "invalid") return tokens.colors.status.error.DEFAULT;
      if (state === "valid") return tokens.colors.status.success.DEFAULT;
      if (focused) return tokens.colors.primary.DEFAULT;

      return tokens.colors.neutral.iconMuted;
    }, [isDisabled, state, focused]);

    const rightActionIconColor = tokens.colors.neutral.iconMuted;

    const renderIcon = (node?: React.ReactNode, color = iconColor) => {
      if (!node) return null;

      if (isIconElement(node)) {
        const injected: IconLikeProps = {};

        if (node.props.color == null) {
          injected.color = color;
        }

        if (node.props.size == null) {
          injected.size = sizeCfg.icon;
        }

        return React.cloneElement(node, injected);
      }

      return node;
    };

    const IconButton = ({
      node,
      onPress,
      a11yLabel,
      side,
    }: {
      node?: React.ReactNode;
      onPress?: () => void;
      a11yLabel?: string;
      side: "left" | "right";
    }) => {
      if (!node) return null;

      const content = (
        <View className="items-center justify-center">
          {renderIcon(
            node,
            side === "right" ? rightActionIconColor : iconColor,
          )}
        </View>
      );

      if (!onPress || isDisabled) return content;

      return (
        <Pressable
          onPress={onPress}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={
            a11yLabel ??
            (side === "left" ? "Left input action" : "Right input action")
          }
          className="items-center justify-center"
          style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
        >
          {content}
        </Pressable>
      );
    };

    return (
      <View className={cn("w-full", containerClassName)}>
        {label ? (
          <Text variant="label" className="mb-2">
            {label}
          </Text>
        ) : null}

        <View
          className={cn(
            "w-full flex-row items-center",
            sizeCfg.wrap,
            inputWrapperClassName,
          )}
          style={{
            backgroundColor,
            borderColor,
            borderWidth: 1,
            opacity: isDisabled ? 0.8 : 1,
          }}
        >
          {leftIcon ? (
            <View style={{ marginEnd: 12 }}>
              <IconButton
                node={leftIcon}
                onPress={onPressLeftIcon}
                a11yLabel={leftIconA11yLabel}
                side="left"
              />
            </View>
          ) : null}

          <RNTextInput
            ref={inputRef}
            testID={testID}
            editable={!isDisabled}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            placeholderTextColor={placeholderColor}
            className={cn(
              "flex-1 font-body",
              sizeCfg.text,
              inputTextCls,
              inputClassName,
            )}
            style={style}
            underlineColorAndroid="transparent"
            {...rest}
          />

          {rightIcon ? (
            <View style={{ marginStart: 12 }}>
              <IconButton
                node={rightIcon}
                onPress={onPressRightIcon}
                a11yLabel={rightIconA11yLabel}
                side="right"
              />
            </View>
          ) : null}
        </View>

        {state === "invalid" && errorText ? (
          <Text className="mt-2 text-[12px]" color="danger">
            {errorText}
          </Text>
        ) : helperText ? (
          <Text className="mt-2 text-[12px]" color="muted">
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  },
);

AppTextInput.displayName = "TextInput";

export { AppTextInput as TextInput };
export default AppTextInput;
