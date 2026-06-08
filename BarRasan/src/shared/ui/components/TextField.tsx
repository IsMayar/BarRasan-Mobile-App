import React from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { AppText } from './AppText';

type TextFieldProps = TextInputProps & {
  label: string;
  helper?: string;
};

export function TextField({ label, helper, className = '', ...props }: TextFieldProps) {
  return (
    <View className="gap-2">
      <AppText variant="label">{label}</AppText>
      <TextInput
        placeholderTextColor="#94A3B8"
        className={`min-h-[50px] rounded-2xl border border-slate-200 bg-white px-4 text-base text-slate-900 ${className}`}
        {...props}
      />
      {helper ? <AppText variant="caption">{helper}</AppText> : null}
    </View>
  );
}
