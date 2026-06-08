// src/shared/utils/rtl.ts
import type { ViewStyle } from "react-native";

import { getLanguage, isLangRTL, type AppLanguage } from "../../i18n";

export type Direction = "rtl" | "ltr";

export function getAppLanguage(): AppLanguage {
  return getLanguage();
}

export function isRTL(): boolean {
  return isLangRTL(getAppLanguage());
}

export function getDirection(): Direction {
  return isRTL() ? "rtl" : "ltr";
}

/**
 * Use only for icons that must visually point with reading/navigation direction.
 *
 * Good examples:
 * - chevron-forward
 * - arrow-right
 * - back/next icons
 *
 * Do NOT use this for normal layout rows/text.
 */
export function mirrorIconIfRTL(): ViewStyle {
  return isRTL() ? { transform: [{ scaleX: -1 }] } : {};
}
