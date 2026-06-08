import React from "react";
import { View } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import type { MainTabParamList } from "./types";

import { HomeScreen } from "../screens/main/HomeScreen";
import { ShipmentListScreen } from "../screens/shipments/ShipmentListScreen";
import { ScanScreen } from "../screens/main/ScanScreen";
import { NotificationsScreen } from "../screens/main/NotificationsScreen";
import { ProfileScreen } from "../screens/profile/ProfileScreen";
import { tokens } from "../theme/tokens";

const Tab = createBottomTabNavigator<MainTabParamList>();

const primaryColor = tokens.colors.primary.DEFAULT;
const inactiveColor = tokens.colors.neutral.iconMuted;
const textColor = tokens.colors.neutral.text;

const icons: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: "home-outline",
  Shipments: "cube-outline",
  Scan: "scan-outline",
  Notifications: "notifications-outline",
  Profile: "person-outline",
};

function getFocusedIcon(
  iconName: keyof typeof Ionicons.glyphMap,
): keyof typeof Ionicons.glyphMap {
  const focusedIcon = iconName.replace(
    "-outline",
    "",
  ) as keyof typeof Ionicons.glyphMap;

  return focusedIcon in Ionicons.glyphMap ? focusedIcon : iconName;
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: primaryColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginBottom: 8,
        },
        tabBarStyle: {
          height: 78,
          borderTopWidth: 0,
          backgroundColor: tokens.colors.neutral.surface,
          shadowColor: textColor,
          shadowOpacity: 0.08,
          shadowRadius: 18,
          elevation: 18,
        },
        tabBarIcon: ({ color, focused }) => {
          const iconName = icons[route.name];

          if (route.name === "Scan") {
            return (
              <View
                style={{
                  height: 48,
                  width: 48,
                  borderRadius: 24,
                  backgroundColor: primaryColor,
                  alignItems: "center",
                  justifyContent: "center",
                  marginTop: -16,
                }}
              >
                <Ionicons name={iconName} size={24} color="#FFFFFF" />
              </View>
            );
          }

          return (
            <Ionicons
              name={focused ? getFocusedIcon(iconName) : iconName}
              size={22}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shipments" component={ShipmentListScreen} />
      <Tab.Screen name="Scan" component={ScanScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export { MainTabs };
export default MainTabs;
