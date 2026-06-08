// src/shared/ui/components/Select.tsx
import React, { useMemo, useState } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  TextInput as RNTextInput,
  View,
} from "react-native";
import { ChevronDown, X, Search } from "lucide-react-native";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import { Text } from "./Text";

export type SelectState = "default" | "valid" | "invalid";

export type SelectOption<T extends string = string> = {
  label: string;
  value: T;
  disabled?: boolean;
};

export type SelectProps<T extends string = string> = {
  label?: string;
  placeholder?: string;
  value?: T;
  onChange: (next: T) => void;
  options: SelectOption<T>[];
  state?: SelectState;
  helperText?: string;
  errorText?: string;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  containerClassName?: string;
  triggerClassName?: string;
  valueClassName?: string;
  testID?: string;
};

export function Select<T extends string = string>({
  label,
  placeholder = "Select...",
  value,
  onChange,
  options,
  state = "default",
  helperText,
  errorText,
  disabled = false,
  leftIcon,
  searchable = false,
  searchPlaceholder = "Search...",
  containerClassName,
  triggerClassName,
  valueClassName,
  testID,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const selected = useMemo(
    () => options.find((o) => o.value === value),
    [options, value],
  );

  const filtered = useMemo(() => {
    if (!searchable) return options;
    const s = q.trim().toLowerCase();
    if (!s) return options;
    return options.filter(
      (o) =>
        o.label.toLowerCase().includes(s) || o.value.toLowerCase().includes(s),
    );
  }, [options, q, searchable]);

  const borderCls = useMemo(() => {
    if (disabled) return "border border-border bg-neutral-light";
    if (state === "valid") return "border border-success bg-surface";
    if (state === "invalid") return "border border-danger bg-surface";
    return "border border-border bg-surface";
  }, [disabled, state]);

  const textCls = useMemo(
    () =>
      disabled ? "text-muted" : selected ? "text-text" : "text-icon-muted",
    [disabled, selected],
  );
  const iconColor = useMemo(() => {
    if (disabled) return tokens.colors.neutral.iconMuted;
    if (state === "invalid") return tokens.colors.status.error.DEFAULT;
    if (state === "valid") return tokens.colors.status.success.DEFAULT;
    return tokens.colors.neutral.iconMuted;
  }, [disabled, state]);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const choose = (v: T) => {
    onChange(v);
    close();
  };

  return (
    <View className={cn("w-full", containerClassName)}>
      {label ? (
        <Text className="mb-2 font-body text-[12px] font-medium text-text">
          {label}
        </Text>
      ) : null}

      <Pressable
        testID={testID}
        disabled={disabled}
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        className={cn(
          "h-12 items-center rounded-2xl px-4",
          borderCls,
          disabled ? "opacity-70" : "active:opacity-90",
          triggerClassName,
        )}
        style={{ flexDirection: "row", gap: 12 }}
      >
        {leftIcon ? (
          <View className="items-center justify-center">
            {React.isValidElement(leftIcon)
              ? React.cloneElement(leftIcon as any, {
                  color: (leftIcon as any).props?.color ?? iconColor,
                  size: (leftIcon as any).props?.size ?? 18,
                })
              : leftIcon}
          </View>
        ) : null}

        <View className="min-w-0 flex-1">
          <Text
            numberOfLines={1}
            className={cn("font-body text-[14px]", textCls, valueClassName)}
          >
            {selected?.label ?? placeholder}
          </Text>
        </View>
        <ChevronDown size={18} color={iconColor} />
      </Pressable>

      {state === "invalid" && errorText ? (
        <Text className="mt-2 font-body text-[12px] text-danger">
          {errorText}
        </Text>
      ) : helperText ? (
        <Text className="mt-2 font-body text-[12px] text-muted">
          {helperText}
        </Text>
      ) : null}

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={close}
      >
        <Pressable
          onPress={close}
          className="flex-1 bg-black/30"
          accessibilityRole="button"
          accessibilityLabel="Close select"
        />
        <View className="absolute bottom-0 left-0 right-0 rounded-t-2xl border border-border bg-surface">
          <View className="items-center py-3">
            <View className="h-1 w-12 rounded-full bg-border" />
          </View>

          <View className="flex-row items-center justify-between px-4 pb-3">
            <Text className="flex-1 font-body text-[16px] font-semibold text-text">
              {label ?? "Select"}
            </Text>
            <Pressable
              onPress={close}
              className="h-9 w-9 items-center justify-center rounded-full active:opacity-80"
              accessibilityRole="button"
              accessibilityLabel="Close"
            >
              <X size={18} color={tokens.colors.neutral.muted} />
            </Pressable>
          </View>

          {searchable ? (
            <View className="px-4 pb-3">
              <View className="flex-row items-center h-11 rounded-2xl border border-border bg-background px-3 gap-2">
                <Search size={18} color={tokens.colors.neutral.iconMuted} />
                <RNTextInput
                  value={q}
                  onChangeText={setQ}
                  placeholder={searchPlaceholder}
                  placeholderTextColor={tokens.colors.neutral.iconMuted}
                  className="flex-1 font-body text-[14px] text-text"
                />
                {q.length ? (
                  <Pressable
                    onPress={() => setQ("")}
                    className="h-8 w-8 items-center justify-center rounded-full active:opacity-80"
                    accessibilityRole="button"
                    accessibilityLabel="Clear search"
                  >
                    <X size={16} color={tokens.colors.neutral.iconMuted} />
                  </Pressable>
                ) : null}
              </View>
            </View>
          ) : null}

          <ScrollView className="max-h-[360px] px-2 pb-6">
            {filtered.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <Pressable
                  key={opt.value}
                  onPress={() => !opt.disabled && choose(opt.value)}
                  disabled={!!opt.disabled}
                  className={cn(
                    "mx-2 my-1 items-center rounded-2xl px-4 py-3",
                    isSelected ? "bg-primary-lighter" : "bg-transparent",
                    !!opt.disabled ? "opacity-50" : "active:opacity-85",
                  )}
                  style={{ flexDirection: "row" }}
                  accessibilityRole="button"
                  accessibilityState={{
                    disabled: !!opt.disabled,
                    selected: isSelected,
                  }}
                >
                  <Text
                    className={cn(
                      "flex-1 font-body text-[14px]",
                      isSelected ? "text-primary" : "text-text",
                    )}
                    numberOfLines={1}
                  >
                    {opt.label}
                  </Text>
                  {isSelected ? (
                    <View className="h-2.5 w-2.5 rounded-full bg-primary" />
                  ) : null}
                </Pressable>
              );
            })}
            {!filtered.length ? (
              <View className="items-center px-6 py-10">
                <Text className="font-body text-[13px] text-muted">
                  No results
                </Text>
              </View>
            ) : null}
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

export default Select;
