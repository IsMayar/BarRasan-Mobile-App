// src/shared/ui/components/RequireAuth.tsx
import React, { useCallback } from "react";
import { ActivityIndicator, View } from "react-native";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { type NativeStackNavigationProp } from "@react-navigation/native-stack";

import type { RootStackParamList } from "../../../navigation/types";
import {
  selectAuthLoading,
  selectAuthUser,
} from "../../../features/auth/authSlice";
import { useAppSelector } from "../../../store/hooks";
import { tokens } from "../../../theme/tokens";

type RequireAuthNavigation = NativeStackNavigationProp<RootStackParamList>;

type RequireAuthProps = {
  children: React.ReactNode;
};

export default function RequireAuth({ children }: RequireAuthProps) {
  const user = useAppSelector(selectAuthUser);
  const loading = useAppSelector(selectAuthLoading);
  const navigation = useNavigation<RequireAuthNavigation>();

  useFocusEffect(
    useCallback(() => {
      if (!loading && !user) {
        navigation.replace("Auth", {
          screen: "SignIn",
        });
      }
    }, [loading, user, navigation]),
  );

  if (loading) {
    return (
      <View style={styles.loaderWrap}>
        <ActivityIndicator size="large" color={tokens.colors.primary.DEFAULT} />
      </View>
    );
  }

  if (!user) return null;

  return <>{children}</>;
}

const styles = {
  loaderWrap: {
    flex: 1,
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
};
