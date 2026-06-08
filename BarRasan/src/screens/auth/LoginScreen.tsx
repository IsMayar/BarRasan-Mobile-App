import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import type { AuthStackParamList } from "../../navigation/types";
import { Screen } from "../../shared/ui/layout/Screen";
import { AppHeader } from "../../shared/ui/components/AppHeader";
import { Banner } from "../../shared/ui/components/Banner";
import { Button } from "../../shared/ui/components/Button";
import { Card } from "../../shared/ui/components/Card";
import { Divider } from "../../shared/ui/components/Divider";
import { Text } from "../../shared/ui/components/Text";
import { TextInput } from "../../shared/ui/components/TextInput";
import { tokens } from "../../theme/tokens";

export function LoginScreen({
  navigation,
}: NativeStackScreenProps<AuthStackParamList, "Login">) {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const primaryColor = tokens.colors.primary.DEFAULT;
  const textColor = tokens.colors.neutral.text;
  const mutedColor = tokens.colors.neutral.muted;
  const borderColor = tokens.colors.neutral.border;

  return (
    <Screen>
      <AppHeader
        title="Welcome back"
        subtitle="Sign in to continue to BarRasan."
        divider={false}
        showBackButton
        onBack={() => navigation.goBack()}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="mt-2">
          <Banner
            variant="info"
            text="Demo mode is enabled. You can continue without real backend authentication."
          />
        </View>

        <Card
          variant="elevated"
          className="mt-5"
          header={
            <View className="flex-row items-center">
              <View
                className="mr-3 h-12 w-12 items-center justify-center rounded-2xl"
                style={{ backgroundColor: tokens.colors.primary.light }}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={22}
                  color={primaryColor}
                />
              </View>

              <View className="flex-1">
                <Text variant="title" className="text-text">
                  Secure access
                </Text>
                <Text
                  variant="caption"
                  color="muted"
                  className="mt-1 leading-5"
                >
                  Use demo credentials or continue to preview all role-based
                  workflows.
                </Text>
              </View>
            </View>
          }
        >
          <View>
            <TextInput
              label="Phone or email"
              placeholder="0700 000 000"
              keyboardType="phone-pad"
              autoCapitalize="none"
              leftIcon={<Ionicons name="person-outline" />}
              helperText="Use any phone number for demo preview."
            />

            <View className="mt-4">
              <TextInput
                label="Password"
                placeholder="Enter password"
                secureTextEntry={!showPassword}
                leftIcon={<Ionicons name="key-outline" />}
                rightIcon={
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                  />
                }
                onPressRightIcon={() => setShowPassword((value) => !value)}
                rightIconA11yLabel={
                  showPassword ? "Hide password" : "Show password"
                }
                helperText="Demo password can be anything."
              />
            </View>

            <View className="mt-4 flex-row items-center justify-between">
              <Pressable
                onPress={() => setRememberMe((value) => !value)}
                className="flex-row items-center"
              >
                <View
                  className="mr-2 h-5 w-5 items-center justify-center rounded-md border"
                  style={{
                    backgroundColor: rememberMe ? primaryColor : "#FFFFFF",
                    borderColor: rememberMe ? primaryColor : borderColor,
                  }}
                >
                  {rememberMe ? (
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  ) : null}
                </View>

                <Text variant="caption" color="muted">
                  Remember me
                </Text>
              </Pressable>

              <Button
                label="Forgot password?"
                variant="link"
                size="sm"
                onPress={() => {}}
              />
            </View>

            <View className="mt-5">
              <Button
                label="Continue"
                size="lg"
                fullWidth
                rightIcon={
                  <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                }
                onPress={() => navigation.navigate("RoleSelection")}
              />
            </View>
          </View>
        </Card>

        <Divider label="demo options" variant="muted" spacing="lg" />

        <View className="flex-row">
          <View className="mr-3 flex-1">
            <Button
              label="Google"
              variant="outline"
              fullWidth
              leftIcon={
                <Ionicons name="logo-google" size={18} color="#EA4335" />
              }
              onPress={() => navigation.navigate("RoleSelection")}
            />
          </View>

          <View className="flex-1">
            <Button
              label="Phone OTP"
              fullWidth
              leftIcon={
                <Ionicons name="call-outline" size={18} color={primaryColor} />
              }
              onPress={() => navigation.navigate("RoleSelection")}
            />
          </View>
        </View>

        <Card variant="outlined" className="mt-5" radius={20}>
          <View className="flex-row items-start">
            <View
              className="mr-3 h-10 w-10 items-center justify-center rounded-2xl"
              style={{ backgroundColor: tokens.colors.status.neutral.light }}
            >
              <Ionicons
                name="shield-checkmark-outline"
                size={20}
                color={mutedColor}
              />
            </View>

            <View className="flex-1">
              <Text variant="label" className="text-text">
                Safe demo preview
              </Text>
              <Text variant="caption" color="muted" className="mt-1 leading-5">
                Backend authentication, OTP, refresh tokens, and session
                handling can be integrated later with RTK Query.
              </Text>
            </View>
          </View>
        </Card>

        <View className="items-center py-5">
          <Text variant="caption" color="muted">
            🇦🇫 Dari · پشتو · English
          </Text>

          <Text
            variant="caption"
            className="mt-2 text-center"
            style={{ color: textColor }}
          >
            BarRasan logistics workspace
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
