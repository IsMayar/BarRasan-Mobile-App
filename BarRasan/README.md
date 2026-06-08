# KarwanHub Mobile App

A senior-level but simple Expo mobile UI for an Afghan trade and logistics platform.

## Tech Stack

- Expo + React Native
- TypeScript
- React Navigation, no Expo Router
- NativeWind / Tailwind classes
- HeroUI-inspired reusable mobile components
- Mock data only, no backend integration yet

## Included UI Flows

- Welcome, login, role selection
- Importer dashboard
- Shipment list and shipment details
- Create shipment
- Driver trip and offline sync concept
- Warehouse receiving and QR scan concept
- Buyer/admin-friendly notifications
- Landed cost calculator
- Profile and settings

## Run

```bash
npm install
npm run typecheck
npx expo start
```

## Important HeroUI Note

The uploaded template uses Expo SDK 50 and NativeWind. The official HeroUI Native package is built around newer HeroUI Native/Uniwind setup, so this project uses stable custom HeroUI-style components to keep the app error-free with the current template. When you upgrade to a newer Expo SDK, you can replace these components with official HeroUI Native components.

## Main Files

```txt
src/bootstrap/AppRoot.tsx
src/navigation/RootNavigator.tsx
src/navigation/MainTabs.tsx
src/screens/auth/*
src/screens/main/*
src/screens/shipments/*
src/screens/tools/CostCalculatorScreen.tsx
src/screens/profile/*
src/shared/ui/components/*
src/shared/data/mockData.ts
```
