// src/shared/ui/components/LanguagePill.tsx
import React, { useState } from "react";
import { Pressable, View } from "react-native";
import { Globe } from "lucide-react-native";

import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";
import Text from "./Text";
import { Button } from "./Button";
import { Modal } from "./Modal";
import { LanguageOption } from "./LanguageOption";
import {
  getLanguage,
  isLangRTL,
  setLanguage,
  type AppLanguage,
} from "../../../i18n";

type Labels = {
  title: string;
  cancel?: string;
  confirm: string;
  english: string;
  dari: string;
  pashto: string;
};

type LanguagePillProps = {
  value?: AppLanguage;
  onSelect?: (lang: AppLanguage) => void | Promise<void>;
  labels: Labels;
  className?: string;
};

const LANGS: AppLanguage[] = ["en", "fa", "ps"];

function labelFor(code: AppLanguage, labels: Labels) {
  if (code === "en") return labels.english;
  if (code === "fa") return labels.dari;
  return labels.pashto;
}

function abbreviationFor(code: AppLanguage) {
  if (code === "en") return "ENG";
  if (code === "fa") return "DA";
  return "PS";
}

export function LanguagePill({
  value,
  onSelect,
  labels,
  className,
}: LanguagePillProps) {
  const current = value ?? getLanguage();

  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<AppLanguage>(current);
  const [saving, setSaving] = useState(false);

  const pillText = abbreviationFor(current);

  const openSheet = () => {
    setDraft(value ?? getLanguage());
    setOpen(true);
  };

  const closeSheet = () => {
    if (!saving) setOpen(false);
  };

  const cancel = () => {
    if (saving) return;

    setDraft(value ?? getLanguage());
    setOpen(false);
  };

  const apply = async () => {
    const latestCurrent = value ?? getLanguage();

    if (draft === latestCurrent) {
      closeSheet();
      return;
    }

    const directionChanged = isLangRTL(latestCurrent) !== isLangRTL(draft);

    setSaving(true);

    try {
      if (onSelect) {
        await onSelect(draft);
      } else {
        await setLanguage(draft);
      }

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
        onPress={openSheet}
        accessibilityRole="button"
        accessibilityLabel={labels.title}
        disabled={saving}
        className={cn(
          "flex-row items-center gap-1.5 rounded-full border border-primary bg-primary px-3 py-2 active:opacity-90",
          saving && "opacity-70",
          className,
        )}
      >
        <Globe size={16} color={tokens.colors.neutral.surface} />

        <Text className="font-body text-[12px] font-semibold tracking-[0.5px] text-white">
          {pillText}
        </Text>
      </Pressable>

      <Modal
        isOpen={open}
        onClose={cancel}
        title={labels.title}
        closeOnOverlayPress={!saving}
        size="md"
      >
        <View className="gap-4">
          <View className="gap-3">
            {LANGS.map((code) => (
              <LanguageOption
                key={code}
                label={abbreviationFor(code)}
                nativeLabel={labelFor(code, labels)}
                selected={draft === code}
                onSelect={() => setDraft(code)}
                disabled={saving}
                testID={`lang_${code}`}
              />
            ))}
          </View>

          <Button
            label={labels.confirm}
            variant="primary"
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

export default LanguagePill;
