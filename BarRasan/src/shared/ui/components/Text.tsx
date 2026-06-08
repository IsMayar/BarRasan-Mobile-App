// src/shared/ui/components/Text.tsx
import React from "react";
import { Text as RNText, type TextProps, type TextStyle } from "react-native";

import { cn } from "../../utils/cn";

type Direction = "auto" | "ltr" | "rtl";

export type TextVariant =
  | "body"
  | "muted"
  | "caption"
  | "label"
  | "title"
  | "titleLg"
  | "headline";

export type TextColor =
  | "text"
  | "muted"
  | "primary"
  | "accent"
  | "success"
  | "danger"
  | "warning"
  | "info"
  | "neutral"
  | "inherit";

type Props = Omit<TextProps, "style"> & {
  variant?: TextVariant;
  color?: TextColor;
  direction?: Direction;
  className?: string;
  style?: TextProps["style"];
};

const variantClass: Record<TextVariant, string> = {
  body: "font-body text-[14px]",
  muted: "font-body text-[14px]",
  caption: "font-body text-[12px]",
  label: "font-body-medium text-[13px]",
  title: "font-body-black text-[18px]",
  titleLg: "font-body-black text-[20px]",
  headline: "font-body-black text-[24px]",
};

const colorClass: Record<TextColor, string> = {
  text: "text-text",
  muted: "text-muted",
  primary: "text-primary",
  accent: "text-accent",
  success: "text-success",
  danger: "text-danger",
  warning: "text-warning",
  info: "text-info",
  neutral: "text-neutral",
  inherit: "",
};

export const Text: React.FC<Props> = ({
  variant = "body",
  color = "text",
  direction = "auto",
  className,
  style,
  children,
  ...rest
}) => {
  const explicitDirectionStyle: TextStyle | undefined =
    direction !== "auto"
      ? {
          writingDirection: direction,
          textAlign: direction === "rtl" ? "right" : "left",
        }
      : undefined;

  return (
    <RNText
      {...rest}
      allowFontScaling={false}
      className={cn(variantClass[variant], colorClass[color], className)}
      style={[explicitDirectionStyle, style]}
    >
      {children}
    </RNText>
  );
};

export default Text;
