// src/shared/ui/components/SkeletonCard.tsx
import React from "react";
import { View } from "react-native";

import { Skeleton } from "./Skeleton";
import { cn } from "../../utils/cn";

export type SkeletonCardProps = {
  className?: string;
};

export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <View
      className={cn(
        "rounded-2xl border border-border bg-surface p-4",
        className,
      )}
    >
      <View className="flex-row items-center gap-3">
        <Skeleton variant="circle" width={48} height={48} />

        <View className="flex-1 gap-2">
          <Skeleton variant="line" width="70%" height={14} />
          <Skeleton variant="line" width="48%" height={12} />
        </View>
      </View>
    </View>
  );
}

export default SkeletonCard;
