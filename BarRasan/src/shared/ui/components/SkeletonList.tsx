// src/shared/ui/components/SkeletonList.tsx
import React from "react";
import { View } from "react-native";

import { SkeletonCard } from "./SkeletonCard";
import { cn } from "../../utils/cn";

export type SkeletonListProps = {
  count?: number;
  className?: string;
};

export function SkeletonList({ count = 5, className }: SkeletonListProps) {
  return (
    <View className={cn("gap-3", className)}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </View>
  );
}

export default SkeletonList;
