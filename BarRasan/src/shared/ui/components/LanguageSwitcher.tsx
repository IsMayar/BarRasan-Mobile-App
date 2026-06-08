// src/shared/ui/components/LanguageSwitcher.tsx
import React, { useMemo, useState } from "react";
import { Pressable, View } from "react-native";
import { Globe } from "lucide-react-native";
import { useTranslation } from "react-i18next";

import { tokens } from "../../../theme/tokens";
import {
  getLanguage,
  isLangRTL,
  setLanguage,
  type AppLanguage,
} from "../../../i18n";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { LanguageOption } from "./LanguageOption";
import { Text } from "./Text";

const LANGUAGES: AppLanguage[] = ["en", "fa", "ps"];

function labelFor(
  lang: AppLanguage,
  t: ReturnType<typeof useTranslation>["t"],
) {
  if (lang === "en") return t("languages.english", "English");
  if (lang === "fa") return t("languages.persian", "Dari");
  return t("languages.pashto", "Pashto");
}

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();

  const current = getLanguage();

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<AppLanguage>(current);
  const [saving, setSaving] = useState(false);

  const currentLabel = useMemo(
    () => labelFor(current, t),
    [current, t, i18n.language],
  );

  const openModal = () => {
    setDraft(getLanguage());
    setOpen(true);
  };

  const closeModal = () => {
    if (!saving) setOpen(false);
  };

  const apply = async () => {
    const latest = getLanguage();

    if (draft === latest) {
      closeModal();
      return;
    }

    const directionChanged = isLangRTL(latest) !== isLangRTL(draft);

    setSaving(true);

    try {
      await setLanguage(draft);

      if (!directionChanged) {
        setOpen(false);
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Pressable
        onPress={openModal}
        accessibilityRole="button"
        disabled={saving}
        className="flex-row items-center gap-2 rounded-full border border-primary bg-primary px-3 py-2 active:opacity-90"
      >
        <Globe size={15} color={tokens.colors.neutral.surface} />

        <Text className="text-[12px] font-semibold text-white">
          {currentLabel}
        </Text>
      </Pressable>

      <Modal
        isOpen={open}
        onClose={closeModal}
        title={t("settings.language", "Language")}
        closeOnOverlayPress={!saving}
        size="md"
      >
        <View className="gap-4">
          <View className="gap-3">
            {LANGUAGES.map((lang) => (
              <LanguageOption
                key={lang}
                label={lang.toUpperCase()}
                nativeLabel={labelFor(lang, t)}
                selected={draft === lang}
                onSelect={() => setDraft(lang)}
                disabled={saving}
                testID={`language_${lang}`}
              />
            ))}
          </View>

          <Button
            label={
              saving
                ? t("common.applying", "Applying...")
                : t("common.confirm", "Confirm")
            }
            onPress={apply}
            disabled={saving || draft === current}
            loading={saving}
            fullWidth
          />
        </View>
      </Modal>
    </>
  );
}

export default LanguageSwitcher;
