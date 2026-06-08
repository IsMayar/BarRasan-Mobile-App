import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

type InfoRowProps = {
  title: string;
  subtitle?: string;
  value?: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress?: () => void;
  tone?: 'primary' | 'success' | 'warning' | 'danger' | 'neutral' | 'info';
};

const iconBg = {
  primary: 'bg-cyan-100',
  success: 'bg-green-100',
  warning: 'bg-amber-100',
  danger: 'bg-red-100',
  neutral: 'bg-slate-100',
  info: 'bg-blue-100'
};

const iconColor = {
  primary: '#0E7490',
  success: '#16A34A',
  warning: '#D97706',
  danger: '#DC2626',
  neutral: '#64748B',
  info: '#2563EB'
};

export function InfoRow({ title, subtitle, value, icon, onPress, tone = 'primary' }: InfoRowProps) {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper onPress={onPress} className="flex-row items-center gap-3 rounded-2xl bg-white p-4">
      <View className={`h-11 w-11 items-center justify-center rounded-2xl ${iconBg[tone]}`}>
        <Ionicons name={icon} size={20} color={iconColor[tone]} />
      </View>
      <View className="flex-1">
        <AppText variant="label" className="text-slate-950">{title}</AppText>
        {subtitle ? <AppText variant="caption" className="mt-1 text-slate-500">{subtitle}</AppText> : null}
      </View>
      {value ? <AppText variant="label" className="text-slate-900">{value}</AppText> : null}
      {onPress ? <Ionicons name="chevron-forward" size={18} color="#94A3B8" /> : null}
    </Wrapper>
  );
}
