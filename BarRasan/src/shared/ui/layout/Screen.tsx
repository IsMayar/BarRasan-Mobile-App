import React from 'react';
import { ScrollView, View, type ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenProps = ScrollViewProps & {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
};

export function Screen({ children, scroll = true, padded = true, contentContainerStyle, className = '', ...props }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const padding = padded ? 'px-5' : '';

  if (!scroll) {
    return (
      <View className={`flex-1 bg-slate-50 ${padding} ${className}`} style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 12 }}>
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      className={`flex-1 bg-slate-50 ${padding} ${className}`}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 112 }, contentContainerStyle]}
      {...props}
    >
      {children}
    </ScrollView>
  );
}
