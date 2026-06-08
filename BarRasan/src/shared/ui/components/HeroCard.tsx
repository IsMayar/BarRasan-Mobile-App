import React from 'react';
import { View, type ViewProps } from 'react-native';

export function HeroCard({ className = '', ...props }: ViewProps) {
  return <View className={`rounded-3xl border border-slate-100 bg-white p-5 shadow-sm ${className}`} {...props} />;
}
