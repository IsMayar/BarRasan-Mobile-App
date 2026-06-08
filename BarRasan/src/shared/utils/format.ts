// src/shared/utils/format.ts
import i18n from "../../i18n";

// Known locales (best-effort):
const LOCALE_FA = "fa-AF"; // Dari/Persian Afghanistan
const LOCALE_PS = "ps-AF"; // Pashto Afghanistan (may not be available)
const LOCALE_EN = "en-US";

function resolveLocale() {
  const lng = i18n.language?.split("-")[0];

  if (lng === "ps") return LOCALE_PS;
  if (lng === "fa") return LOCALE_FA;
  return LOCALE_EN;
}

export function formatNumber(value: number) {
  try {
    return new Intl.NumberFormat(resolveLocale()).format(value);
  } catch {
    return String(value);
  }
}

export function formatCurrencyAFN(value: number) {
  try {
    return new Intl.NumberFormat(resolveLocale(), {
      style: "currency",
      currency: "AFN",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `AFN ${value}`;
  }
}
