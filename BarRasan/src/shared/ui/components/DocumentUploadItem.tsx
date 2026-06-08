// src/shared/ui/components/DocumentUploadItem.tsx
import React, { useMemo } from "react";
import {
  ActivityIndicator,
  Pressable,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  Camera,
  CircleCheck,
  FileText,
  TriangleAlert,
} from "lucide-react-native";

import { cn } from "../../utils/cn";
import Text from "./Text";
import { Button } from "./Button";
import { tokens } from "../../../theme/tokens";

export type DocumentUploadStatus =
  | "uploaded"
  | "empty"
  | "pending"
  | "rejected";

export type DocumentUploadItemProps = {
  title: string;
  subtitle: string;
  status: DocumentUploadStatus;
  actionLabel: string;
  onPress: () => void;
  icon?: React.ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  loading?: boolean;
  fileName?: string | null;
};

type IconLikeProps = { color?: string; size?: number };

function isIconElement(
  node: React.ReactNode,
): node is React.ReactElement<IconLikeProps> {
  if (!React.isValidElement(node)) return false;

  const props = (node as React.ReactElement<any>).props;
  return props != null && typeof props === "object";
}

export function DocumentUploadItem({
  title,
  subtitle,
  status,
  actionLabel,
  onPress,
  icon,
  className,
  style,
  disabled = false,
  loading = false,
  fileName,
}: DocumentUploadItemProps): React.JSX.Element {
  const cfg = useMemo(() => {
    switch (status) {
      case "uploaded":
        return {
          borderColor: tokens.colors.primary.light,
          tileBg: tokens.colors.primary.lighter,
          iconColor: tokens.colors.primary.DEFAULT,
        };

      case "pending":
        return {
          borderColor: tokens.colors.primary.light,
          tileBg: tokens.colors.primary.lighter,
          iconColor: tokens.colors.primary.DEFAULT,
        };

      case "rejected":
        return {
          borderColor: tokens.colors.status.error.light,
          tileBg: tokens.colors.status.error.light,
          iconColor: tokens.colors.status.error.DEFAULT,
        };

      default:
        return {
          borderColor: tokens.colors.neutral.border,
          tileBg: tokens.colors.primary.lighter,
          iconColor: tokens.colors.primary.DEFAULT,
        };
    }
  }, [status]);

  const defaultIcon = useMemo(() => {
    switch (status) {
      case "uploaded":
        return <CircleCheck />;

      case "rejected":
        return <TriangleAlert />;

      case "empty":
        return <Camera />;

      default:
        return <FileText />;
    }
  }, [status]);

  const renderIcon = (): React.ReactNode => {
    const node = icon ?? defaultIcon;

    if (loading) {
      return <ActivityIndicator size="small" color={cfg.iconColor} />;
    }

    if (isIconElement(node)) {
      return React.cloneElement(node, {
        size: node.props.size ?? 28,
        color: node.props.color ?? cfg.iconColor,
      });
    }

    return node;
  };

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={disabled || loading ? undefined : onPress}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${subtitle}.`}
      className={cn("w-full rounded-[22px] bg-surface px-4 py-4", className)}
      style={[
        tokens.shadows.card,
        {
          borderWidth: 1,
          borderColor: cfg.borderColor,
          opacity: disabled ? 0.65 : 1,
        },
        style,
      ]}
    >
      <View className="flex-row items-start">
        <View
          className="h-14 w-14 items-center justify-center rounded-2xl"
          style={{ backgroundColor: cfg.tileBg }}
        >
          {renderIcon()}
        </View>

        <View className="ml-4 min-w-0 flex-1">
          <Text className="font-body text-[15px] font-semibold text-text">
            {title}
          </Text>

          <Text className="mt-1 font-body text-[13px] leading-5 text-text">
            {fileName || subtitle}
          </Text>
        </View>
      </View>

      <Button
        label={loading ? "" : actionLabel}
        onPress={onPress}
        disabled={disabled || loading}
        variant="outline"
        size="sm"
        fullWidth
        className="mt-4 border-border"
        textClassName="text-text"
        leftIcon={
          loading ? (
            <ActivityIndicator
              size="small"
              color={tokens.colors.primary.DEFAULT}
            />
          ) : undefined
        }
      />
    </Pressable>
  );
}

export default DocumentUploadItem;
