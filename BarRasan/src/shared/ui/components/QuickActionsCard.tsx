// src/shared/ui/components/QuickActionsCard.tsx
import React from "react";
import { View, type ViewStyle } from "react-native";

import { cn } from "../../utils/cn";
import Card from "./Card";
import IconContainer from "./IconContainer";
import { Text } from "./Text";

type Props = {
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
  variant?: "primary" | "outline";
  style?: ViewStyle;
};

export const QuickActionsCard: React.FC<Props> = ({
  title,
  icon,
  onPress,
  variant = "outline",
  style,
}) => {
  const isPrimary = variant === "primary";

  return (
    <View className="flex-1" style={style}>
      <Card
        onPress={onPress}
        variant={isPrimary ? "elevated" : "default"}
        className={cn(
          "w-full overflow-hidden rounded-2xl items-center",
          isPrimary ? "bg-primary" : "bg-surface border-2 border-primary",
        )}
        contentClassName="min-h-[140px] px-5 pt-6 pb-5"
        accessibilityLabel={title}
      >
        <View className="flex-1 items-center justify-center">
          <View className="mt-1">
            <IconContainer
              icon={icon}
              className={cn(isPrimary ? "bg-white/15" : "bg-black/5")}
            />
          </View>

          <Text
            className={cn(
              "mb-1 mt-7 text-center font-body text-[18px] font-bold",
              isPrimary ? "text-white" : "text-primary",
            )}
          >
            {title}
          </Text>
        </View>
      </Card>
    </View>
  );
};
