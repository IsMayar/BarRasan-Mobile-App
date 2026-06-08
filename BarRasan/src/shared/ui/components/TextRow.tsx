// src/shared/ui/components/TextRow.tsx
import React from "react";
import { View } from "react-native";
import Text from "./Text";
import Badge from "./Badge";
import { isRTL } from "../../utils/rtl";

type BadgeVariant = React.ComponentProps<typeof Badge>["variant"];
type BadgeSize = React.ComponentProps<typeof Badge>["size"];

type Props = {
  label: string;
  value?: string;
  badgeLabel?: string;
  badgeVariant?: BadgeVariant;
  badgeSize?: BadgeSize;
};

export default function TextRow({
  label,
  value,
  badgeLabel,
  badgeVariant = "info",
  badgeSize = "sm",
}: Props) {
  const rtl = isRTL();

  return (
    <View
      className="items-center justify-between"
      style={{ flexDirection: rtl ? "row-reverse" : "row" }}
    >
      <Text className="text-muted text-[14px]">{label}</Text>

      {badgeLabel ? (
        <Badge label={badgeLabel} variant={badgeVariant} size={badgeSize} />
      ) : (
        <Text className="text-[14px] text-text">{value ?? ""}</Text>
      )}
    </View>
  );
}
