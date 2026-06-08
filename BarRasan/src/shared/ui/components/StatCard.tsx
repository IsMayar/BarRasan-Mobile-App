import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

export function StatCard({ label, value, icon, tone = 'primary' }: { label: string; value: string; icon: keyof typeof Ionicons.glyphMap; tone?: 'primary' | 'warning' | 'success' | 'danger' }) {
  const colors = {
    primary: ['bg-cyan-100', '#0E7490'],
    warning: ['bg-amber-100', '#D97706'],
    success: ['bg-green-100', '#16A34A'],
    danger: ['bg-red-100', '#DC2626']
  } as const;
  return (
    <View className="flex-1 rounded-3xl border border-slate-100 bg-white p-4">
      <View className={`mb-4 h-10 w-10 items-center justify-center rounded-2xl ${colors[tone][0]}`}>
        <Ionicons name={icon} size={19} color={colors[tone][1]} />
      </View>
      <AppText variant="title" className="text-xl">{value}</AppText>
      <AppText variant="caption" className="mt-1">{label}</AppText>
    </View>
  );
}
