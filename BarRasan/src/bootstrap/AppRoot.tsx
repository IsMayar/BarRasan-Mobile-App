import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import RootNavigator from "../navigation/RootNavigator";
import { AppStateProvider } from "../shared/context/AppStateContext";
import { tokens } from "../theme/tokens";

const backgroundColor = tokens.colors.neutral.background;

function AppRoot() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor }}>
      <SafeAreaProvider>
        <AppStateProvider>
          <NavigationContainer>
            <StatusBar style="dark" backgroundColor={backgroundColor} />
            <RootNavigator />
          </NavigationContainer>
        </AppStateProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export { AppRoot };
export default AppRoot;
