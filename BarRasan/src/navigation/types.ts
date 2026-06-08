import type { NavigatorScreenParams } from "@react-navigation/native";

import type { Shipment } from "../shared/data/mockData";

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  RoleSelection: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Shipments: undefined;
  Scan: undefined;
  Notifications: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;

  CreateShipment: undefined;
  ShipmentDetails: { shipment: Shipment };
  CostCalculator: undefined;
  DriverTrip: { shipment: Shipment };
  WarehouseReceive: undefined;
  Settings: undefined;
};
