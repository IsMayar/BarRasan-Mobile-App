import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../shared/ui/layout/Screen';
import { AppHeader } from '../../shared/ui/components/AppHeader';
import { AppText } from '../../shared/ui/components/AppText';
import { HeroButton } from '../../shared/ui/components/HeroButton';
import { InfoRow } from '../../shared/ui/components/InfoRow';

const SCAN_TYPES = [
  {
    title: 'Shipment QR',
    subtitle: 'Open shipment detail instantly',
    icon: 'cube-outline' as const,
    tone: 'primary' as const,
  },
  {
    title: 'Proof of delivery',
    subtitle: 'Confirm buyer received goods',
    icon: 'checkmark-done-outline' as const,
    tone: 'success' as const,
  },
  {
    title: 'Warehouse bin',
    subtitle: 'Move goods to storage location',
    icon: 'file-tray-stacked-outline' as const,
    tone: 'warning' as const,
  },
];

export function ScanScreen() {
  return (
    <Screen >
      <AppHeader
        title="QR scanner"
        subtitle="Scan shipments, bins, or delivery proofs."
      />

      <View className="overflow-hidden rounded-[28px] bg-slate-900 shadow-lg shadow-slate-900/30">
        <View className="relative items-center p-6">
          <View className="absolute left-8 top-8 h-8 w-8 border-l-3 border-t-3 border-cyan-400 rounded-tl-lg" />
          <View className="absolute right-8 top-8 h-8 w-8 border-r-3 border-t-3 border-cyan-400 rounded-tr-lg" />
          <View className="absolute bottom-8 left-8 h-8 w-8 border-b-3 border-l-3 border-cyan-400 rounded-bl-lg" />
          <View className="absolute bottom-8 right-8 h-8 w-8 border-b-3 border-r-3 border-cyan-400 rounded-br-lg" />

          <View className="my-16 items-center">
            <View className="mb-4 h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20">
              <Ionicons name="scan-outline" size={36} color="#22D3EE" />
            </View>
            <AppText variant="title" className="text-white">
              Ready to scan
            </AppText>
            <AppText variant="caption" className="mt-2 max-w-[240px] text-center text-slate-400">
              Point your camera at a QR code to get started
            </AppText>
          </View>

          <View className="h-0.5 w-48 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60" />
        </View>

        <View className="border-t border-white/10 px-6 py-4">
          <HeroButton
            title="Open camera"
            icon="camera-outline"
            full
            onPress={() => {}}
          />
        </View>
      </View>

      <View className="mt-5">
        <AppText variant="subtitle" className="mb-3 px-1">
          What to scan
        </AppText>
        <View className="gap-2.5">
          {SCAN_TYPES.map((item) => (
            <InfoRow
              key={item.title}
              title={item.title}
              subtitle={item.subtitle}
              icon={item.icon}
              tone={item.tone}
            />
          ))}
        </View>
      </View>

      <View className="mt-5">
        <Pressable className="flex-row items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 py-4">
          <Ionicons name="keypad-outline" size={18} color="#94A3B8" />
          <AppText variant="body" className="font-medium text-slate-500">
            Enter code manually
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}