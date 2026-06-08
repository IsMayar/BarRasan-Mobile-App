import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";
import type { RootStackParamList } from "./types";

import { CreateShipmentScreen } from "../screens/shipments/CreateShipmentScreen";
import { ShipmentDetailsScreen } from "../screens/shipments/ShipmentDetailsScreen";
import { CostCalculatorScreen } from "../screens/tools/CostCalculatorScreen";
import { DriverTripScreen } from "../screens/shipments/DriverTripScreen";
import { WarehouseReceiveScreen } from "../screens/shipments/WarehouseReceiveScreen";
import { SettingsScreen } from "../screens/profile/SettingsScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Auth">
      <Stack.Screen name="Auth" component={AuthStack} />
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="CreateShipment" component={CreateShipmentScreen} />
      <Stack.Screen name="ShipmentDetails" component={ShipmentDetailsScreen} />
      <Stack.Screen name="CostCalculator" component={CostCalculatorScreen} />
      <Stack.Screen name="DriverTrip" component={DriverTripScreen} />
      <Stack.Screen name="WarehouseReceive" component={WarehouseReceiveScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}

export { RootNavigator };
export default RootNavigator;