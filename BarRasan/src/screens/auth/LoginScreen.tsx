import React, { useState } from "react";
import { View, Pressable, KeyboardAvoidingView, Platform } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { AppText } from "../../shared/ui/components/AppText";
import { TextField } from "../../shared/ui/components/TextField";
import { HeroButton } from "../../shared/ui/components/HeroButton";

export function LoginScreen({
  navigation,
}: NativeStackScreenProps<AuthStackParamList, "Login">) {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <Screen>
      <AppHeader
        title="Welcome back"
        subtitle="Sign in to your KarwanHub workspace."
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <View className="mt-2 flex-1 gap-5">
          <View className="rounded-[24px] bg-white p-5 shadow-sm shadow-slate-200/50">
            <View className="gap-4">
              <TextField
                label="Phone or email"
                placeholder="0700 000 000"
                keyboardType="phone-pad"
                autoCapitalize="none"
              />
              <TextField
                label="Password"
                placeholder="••••••••"
                secureTextEntry={!showPassword}
              />

              <View className="flex-row items-center justify-between">
                <Pressable
                  onPress={() => setRememberMe(!rememberMe)}
                  className="flex-row items-center gap-2"
                >
                  <View
                    className={`h-5 w-5 items-center justify-center rounded-md border-2 ${
                      rememberMe
                        ? "border-cyan-600 bg-cyan-600"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {rememberMe && (
                      <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                    )}
                  </View>
                  <AppText variant="caption" className="text-slate-600">
                    Remember me
                  </AppText>
                </Pressable>
                <Pressable>
                  <AppText
                    variant="caption"
                    className="font-semibold text-cyan-700"
                  >
                    Forgot password?
                  </AppText>
                </Pressable>
              </View>

              <View className="pt-1">
                <HeroButton
                  title="Continue"
                  full
                  onPress={() => navigation.navigate("RoleSelection")}
                />
              </View>
            </View>
          </View>

          <View className="flex-row items-center gap-4 px-2">
            <View className="flex-1 h-px bg-slate-200" />
            <AppText variant="caption" className="text-slate-400">
              or continue with
            </AppText>
            <View className="flex-1 h-px bg-slate-200" />
          </View>

          <View className="flex-row gap-3">
            <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 shadow-sm">
              <Ionicons name="logo-google" size={20} color="#EA4335" />
              <AppText variant="body" className="font-medium text-slate-700">
                Google
              </AppText>
            </Pressable>
            <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 shadow-sm">
              <Ionicons name="call-outline" size={20} color="#0E7490" />
              <AppText variant="body" className="font-medium text-slate-700">
                Phone OTP
              </AppText>
            </Pressable>
          </View>

          <View className="flex-row gap-3 rounded-2xl bg-cyan-50/80 p-4">
            <View className="mt-0.5 h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-cyan-100">
              <Ionicons name="information-outline" size={16} color="#0E7490" />
            </View>
            <View className="flex-1">
              <AppText
                variant="caption"
                className="font-semibold text-cyan-900"
              >
                Demo Mode
              </AppText>
              <AppText
                variant="caption"
                className="mt-0.5 leading-relaxed text-cyan-800/70"
              >
                Backend integration with RTK Query can be added later. Tap
                Continue to preview the full UI.
              </AppText>
            </View>
          </View>

          <View className="items-center gap-2 pb-2">
            <AppText variant="caption" className="text-slate-400">
              🇦🇫 Dari · پشتو · English
            </AppText>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
