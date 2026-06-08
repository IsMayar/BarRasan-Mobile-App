import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from './AppText';

type HeroButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  full?: boolean;
};

const styles = {
  primary: 'bg-cyan-700 border-cyan-700',
  secondary: 'bg-amber-500 border-amber-500',
  outline: 'bg-white border-slate-200',
  ghost: 'bg-transparent border-transparent',
  danger: 'bg-red-600 border-red-600'
};

const textStyles = {
  primary: 'text-white',
  secondary: 'text-slate-950',
  outline: 'text-slate-900',
  ghost: 'text-cyan-800',
  danger: 'text-white'
};

export function HeroButton({ title, onPress, variant = 'primary', icon, disabled, loading, full }: HeroButtonProps) {
  const iconColor = variant === 'secondary' || variant === 'outline' || variant === 'ghost' ? '#0F172A' : '#FFFFFF';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      className={`${full ? 'w-full' : ''} min-h-[52px] flex-row items-center justify-center gap-2 rounded-2xl border px-5 ${styles[variant]} ${disabled ? 'opacity-50' : 'opacity-100'}`}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <View className="flex-row items-center gap-2">
          {icon ? <Ionicons name={icon} size={19} color={iconColor} /> : null}
          <AppText variant="label" className={textStyles[variant]}>{title}</AppText>
        </View>
      )}
    </Pressable>
  );
}
