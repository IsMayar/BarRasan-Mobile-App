// src/shared/ui/components/ErrorState.tsx
import React from "react";
import { View } from "react-native";
import { AlertTriangle } from "lucide-react-native";

import { Text } from "./Text";
import { Button } from "./Button";
import { cn } from "../../utils/cn";
import { tokens } from "../../../theme/tokens";

type Props = {
  title: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel = "Retry",
  className,
}: Props) {
  return (
    <View
      className={cn(
        "flex-1 items-center justify-center bg-background px-6",
        className,
      )}
    >
      <View className="mb-5 h-16 w-16 items-center justify-center rounded-full bg-danger-light">
        <AlertTriangle size={34} color={tokens.colors.status.error.DEFAULT} />
      </View>

      <Text className="text-center font-body text-[16px] font-semibold text-danger">
        {title}
      </Text>

      {message ? (
        <Text className="mt-2 text-center font-body text-[13px] text-muted leading-5">
          {message}
        </Text>
      ) : null}

      {onRetry ? (
        <Button
          label={retryLabel}
          onPress={onRetry}
          variant="primary"
          className="mt-6"
        />
      ) : null}
    </View>
  );
}

export default ErrorState;
