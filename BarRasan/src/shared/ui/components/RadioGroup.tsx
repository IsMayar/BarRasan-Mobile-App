// src/shared/ui/components/RadioGroup.tsx
import React, { createContext, useContext, useId, useMemo } from "react";
import { View } from "react-native";
import { cn } from "../../utils/cn";

type RadioGroupContextValue<T extends string> = {
  value: T;
  onChange: (next: T) => void;
  name: string;
  disabled: boolean;
  state: "default" | "invalid";
};

const RadioGroupContext = createContext<RadioGroupContextValue<any> | null>(
  null,
);

export function useRadioGroup<T extends string>() {
  const ctx = useContext(RadioGroupContext);
  if (!ctx) {
    throw new Error("Radio must be used inside RadioGroup");
  }
  return ctx as RadioGroupContextValue<T>;
}

export type RadioGroupProps<T extends string> = {
  value: T;
  onChange: (next: T) => void;
  disabled?: boolean;
  state?: "default" | "invalid";
  direction?: "column" | "row";
  gap?: number;
  className?: string;
  name?: string;
  children: React.ReactNode;
};

export function RadioGroup<T extends string>({
  value,
  onChange,
  disabled = false,
  state = "default",
  direction = "column",
  gap = 16,
  className,
  name,
  children,
}: RadioGroupProps<T>) {
  const autoId = useId();
  const groupName = name ?? `radio_group_${autoId}`;

  const ctx = useMemo<RadioGroupContextValue<T>>(
    () => ({
      value,
      onChange,
      name: groupName,
      disabled,
      state,
    }),
    [value, onChange, groupName, disabled, state],
  );

  return (
    <RadioGroupContext.Provider value={ctx}>
      <View
        accessibilityRole="radiogroup"
        className={cn(direction === "row" ? "" : "flex-col", className)}
        style={{
          gap,
          flexDirection: direction === "row" ? "row" : "column",
        }}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

export default RadioGroup;
