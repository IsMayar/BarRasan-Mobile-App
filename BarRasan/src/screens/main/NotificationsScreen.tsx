import React from 'react';
import { View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../../shared/ui/layout/Screen';
import { AppHeader } from '../../shared/ui/components/AppHeader';
import { AppText } from '../../shared/ui/components/AppText';
import { notifications } from '../../shared/data/mockData';

const iconByTone = {
  success: 'checkmark-circle-outline',
  info: 'information-circle-outline',
  warning: 'warning-outline',
} as const;

const toneStyles = {
  success: {
    bg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    iconColor: '#059669',
    titleColor: 'text-emerald-900',
    subtitleColor: 'text-emerald-700/70',
  },
  info: {
    bg: 'bg-cyan-50',
    iconBg: 'bg-cyan-100',
    iconColor: '#0E7490',
    titleColor: 'text-cyan-900',
    subtitleColor: 'text-cyan-700/70',
  },
  warning: {
    bg: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    iconColor: '#D97706',
    titleColor: 'text-amber-900',
    subtitleColor: 'text-amber-700/70',
  },
} as const;

export function NotificationsScreen() {
  return (
    <Screen >
      <AppHeader
        title="Notifications"
        subtitle={`${notifications.length} updates`}
      />

      <View className="mb-4 flex-row gap-2">
        {['All', 'Unread', 'Alerts'].map((filter, i) => (
          <Pressable
            key={filter}
            className={`rounded-full px-4 py-2 ${
              i === 0
                ? 'bg-cyan-700 shadow-sm shadow-cyan-700/25'
                : 'bg-slate-100'
            }`}
          >
            <AppText
              variant="caption"
              className={`font-semibold ${i === 0 ? 'text-white' : 'text-slate-600'}`}
            >
              {filter}
            </AppText>
          </Pressable>
        ))}
      </View>

      <View className="gap-2.5">
        {notifications.map((item, index) => {
          const style = toneStyles[item.tone];
          const isUnread = index === 0;
          return (
            <View
              key={item.id}
              className={`flex-row gap-3 rounded-2xl ${style.bg} p-4 ${isUnread ? 'ring-1 ring-cyan-300/40' : ''}`}
            >
              <View className="relative">
                <View className={`h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}>
                  <Ionicons
                    name={iconByTone[item.tone]}
                    size={20}
                    color={style.iconColor}
                  />
                </View>
                {isUnread && (
                  <View className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-cyan-500" />
                )}
              </View>
              <View className="flex-1">
                <AppText
                  variant="body"
                  className={`font-semibold ${style.titleColor}`}
                >
                  {item.title}
                </AppText>
                <AppText
                  variant="caption"
                  className={`mt-0.5 leading-relaxed ${style.subtitleColor}`}
                >
                  {item.text}
                </AppText>
                <AppText variant="caption" className="mt-2 text-slate-400">
                  2 min ago
                </AppText>
              </View>
              <Pressable className="h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/60">
                <Ionicons name="chevron-forward" size={14} color="#94A3B8" />
              </Pressable>
            </View>
          );
        })}
      </View>

      <View className="mt-6 items-center gap-2">
        <AppText variant="caption" className="text-slate-400">
          Scroll up for older notifications
        </AppText>
      </View>
    </Screen>
  );
}