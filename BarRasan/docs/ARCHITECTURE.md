# Architecture

This template ships with a baseline Expo + React Native foundation that standardizes navigation, state, theming, i18n/RTL, and data access. The goal is to keep feature teams productive while enforcing safe defaults.

## Navigation
- Uses **React Navigation** with a root stack (`RootStack`) that swaps between `AuthStack` (login placeholder) and `MainTabs` (Home, Activity, Settings).
- Tabs host route-level screens and can be extended by feature modules.
- Deep linking configuration scaffolding is defined in `src/navigation/linking.ts` and can be expanded later.
- Route typings live in `src/navigation/types.ts`.

## State Management & API Layer
- Redux Toolkit powers the global store in `src/store/index.ts` with typed hooks in `src/store/hooks.ts`.
- RTK Query provides the API layer via `src/services/api/baseApi.ts`. Features inject endpoints through `createApi().injectEndpoints` (see `src/features/home/api.ts`).
- Normalized error helpers live in `src/shared/utils/errors.ts`.

## Theming
- Theme tokens are centralized in `src/theme/tokens.ts` (colors, spacing, typography, radii, shadows).
- `ThemeProvider` wraps the app to expose the theme via context and `useTheme` hook (`src/theme/ThemeProvider.tsx`).
- UI kit components consume tokens for consistent spacing, typography, and color usage.

## Internationalization & RTL
- i18n is powered by `i18next` + `react-i18next` with English, Dari, and Pashto translations configured in `src/i18n/index.ts`.
- RTL helpers (`src/shared/utils/rtl.ts`) surface `isRTL`, `rtlStyle`, and `rtlRow` utilities; components apply them to paddings and icon alignment.
- Language switching is handled by `setLanguage` in `src/i18n/index.ts` and surfaced in Settings.

## Services & Storage
- `src/services/config.ts` safely reads runtime config and environment names from `app.config.ts` extras.
- `src/services/storage.ts` wraps AsyncStorage with namespaced helpers plus token stubs.

## Shared UI Kit
- Reusable components live under `src/shared/ui/components/` and are wired to theme + RTL support (buttons, inputs, selectors, badges, cards, rows, overlays, toasts, loading states, empty/error states).
- `src/screens/UiKitPreviewScreen.tsx` demonstrates every component variant.

## Features & Screens
- Feature modules live under `src/features/*` with colocated screens, components, and API injections.
- Starter screens: Home uses cards/list rows, Activity shows list + empty/loading states, Settings exposes language/theme toggles, Auth contains a login placeholder.

## Folder Overview
```
src/
  app/          # App bootstrap + provider registration
  navigation/   # Stacks, tabs, linking config, route types
  screens/      # Cross-feature screens (UI kit preview)
  features/     # Feature modules (auth, home, activity, settings)
  shared/       # UI kit, hooks, utils, types
  services/     # API base, config, storage helpers
  store/        # Redux store + typed hooks
  i18n/         # Translations + helpers
  theme/        # Theme tokens + provider
assets/         # Fonts, images, icons
```
