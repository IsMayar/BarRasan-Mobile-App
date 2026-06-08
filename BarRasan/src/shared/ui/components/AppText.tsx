import React from 'react';
import { Text as RNText, type TextProps } from 'react-native';

type AppTextProps = TextProps & {
  variant?: 'hero' | 'title' | 'subtitle' | 'body' | 'caption' | 'label';
  muted?: boolean;
};

const variantClasses = {
  hero: 'text-4xl font-extrabold leading-tight text-slate-950',
  title: 'text-2xl font-extrabold text-slate-950',
  subtitle: 'text-lg font-bold text-slate-900',
  body: 'text-base text-slate-700',
  caption: 'text-xs text-slate-500',
  label: 'text-sm font-semibold text-slate-700'
};

export function AppText({ variant = 'body', muted, className = '', ...props }: AppTextProps) {
  return <RNText className={`${variantClasses[variant]} ${muted ? 'text-slate-500' : ''} ${className}`} {...props} />;
}
