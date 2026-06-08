// src/shared/ui/components/Modal.tsx
import React from "react";
import { Modal as RNModal, Pressable, View } from "react-native";

import { tokens } from "../../../theme/tokens";
import { cn } from "../../utils/cn";
import Text from "./Text";

export type ModalSize = "sm" | "md" | "lg";

export type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: ModalSize;
  closeOnOverlayPress?: boolean;
  children: React.ReactNode;
};

export function Modal({
  isOpen,
  onClose,
  title,
  size = "md",
  closeOnOverlayPress = true,
  children,
}: ModalProps) {
  const sizeMap: Record<ModalSize, string> = {
    sm: "max-w-[320px]",
    md: "max-w-[420px]",
    lg: "max-w-[560px]",
  };

  if (!isOpen) return null;

  return (
    <RNModal
      transparent
      animationType="fade"
      visible={isOpen}
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <Pressable
        onPress={closeOnOverlayPress ? onClose : undefined}
        className="flex-1 items-center justify-center bg-primary-ink/45 px-6"
      >
        <Pressable
          onPress={(event) => event.stopPropagation()}
          className={cn(
            "w-full rounded-2xl border border-border bg-surface p-6",
            sizeMap[size],
          )}
          style={tokens.shadows.card}
        >
          {title ? (
            <Text className="mb-4 font-body text-[16px] font-semibold text-text">
              {title}
            </Text>
          ) : null}

          <View>{children}</View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}

export default Modal;
