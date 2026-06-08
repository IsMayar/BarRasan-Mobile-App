// src/theme/shadows.ts
import type { ViewStyle } from "react-native";
import { tokens } from "./tokens";

const createShadow = (shadow: {
  shadowColor: string;
  shadowOpacity: number;
  shadowRadius: number;
  shadowOffset: { width: number; height: number };
  elevation: number;
}): ViewStyle => ({
  shadowColor: shadow.shadowColor,
  shadowOpacity: shadow.shadowOpacity,
  shadowRadius: shadow.shadowRadius,
  shadowOffset: shadow.shadowOffset,
  elevation: shadow.elevation,
});

export const shadow = {
  card: createShadow({
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  }),

  modal: createShadow({
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  }),

  sm: createShadow({
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  }),
} as const;

export type ShadowType = keyof typeof shadow;
