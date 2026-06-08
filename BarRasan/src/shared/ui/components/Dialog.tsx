// src/shared/ui/components/Dialog.tsx
import React from "react";
import { ActivityIndicator, Pressable, View } from "react-native";

import { tokens } from "../../../theme/tokens";
import { Modal } from "./Modal";
import Text from "./Text";

export type DialogAction = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
};

interface Props {
  visible: boolean;
  title: string;
  message?: string;
  onConfirm?: () => void;
  onCancel: () => void;
  confirmLabel?: string;
  cancelLabel: string;
  closeOnOverlayPress?: boolean;
  loading?: boolean;
  actions?: DialogAction[];
}

export const Dialog: React.FC<Props> = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
  confirmLabel,
  cancelLabel,
  closeOnOverlayPress = true,
  loading = false,
  actions,
}) => {
  const dialogActions =
    actions ??
    (onConfirm && confirmLabel
      ? [
          {
            label: confirmLabel,
            onPress: onConfirm,
            disabled: loading,
            loading,
          },
        ]
      : []);

  return (
    <Modal
      isOpen={visible}
      onClose={onCancel}
      title={title}
      closeOnOverlayPress={closeOnOverlayPress}
    >
      <View>
        {message ? (
          <Text className="font-body text-[14px] leading-6 text-muted">
            {message}
          </Text>
        ) : null}

        <View className="mt-8 flex-row flex-wrap items-center justify-end">
          <Pressable
            onPress={onCancel}
            disabled={loading}
            hitSlop={10}
            className="rounded-full px-4 py-2 active:bg-primary-lighter"
            style={{ opacity: loading ? 0.5 : 1 }}
          >
            <Text className="font-body text-[13px] font-bold uppercase text-primary">
              {cancelLabel}
            </Text>
          </Pressable>

          {dialogActions.map((action) => {
            const disabled = loading || action.disabled || action.loading;

            return (
              <Pressable
                key={action.label}
                onPress={action.onPress}
                disabled={disabled}
                hitSlop={10}
                className="ms-3 flex-row items-center rounded-full px-4 py-2 active:bg-primary-lighter"
                style={{ opacity: disabled ? 0.5 : 1 }}
              >
                {action.loading ? (
                  <ActivityIndicator
                    size="small"
                    color={tokens.colors.primary.DEFAULT}
                    style={{ marginEnd: 6 }}
                  />
                ) : null}

                <Text className="font-body text-[13px] font-bold uppercase text-primary">
                  {action.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </Modal>
  );
};

export default Dialog;
