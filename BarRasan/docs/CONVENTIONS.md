# Conventions

## Naming
- Files and folders use `kebab-case` except React components (`PascalCase`).
- Slices, hooks, and utilities use descriptive names (e.g., `useTheme`, `useAppDispatch`).
- Translation keys use `feature.key` format (e.g., `home.title`).

## Components
- Reusable UI lives in `src/shared/ui/components`. Each component consumes theme tokens and supports RTL via helpers in `src/shared/utils/rtl.ts`.
- Prefer composition: build screens from UI kit pieces instead of one-off styles.
- Maintain accessible touch targets (min height 44) and provide `accessibilityLabel` where helpful.

## Screens
- Route-level screens belong in `src/screens` (cross-feature) or `src/features/*/screens` when feature-specific.
- Keep screen files focused on composition; move complex logic to hooks or utilities.

## Feature Modules
- Each feature can include `screens/`, `components/`, `api.ts`, and `types.ts` under `src/features/<feature>/`.
- Add RTK Query endpoints via `createFeatureApi` pattern (see `src/features/home/api.ts`).

## Styling & Theming
- Use theme spacing helpers (`spacing()`) and typography tokens instead of magic numbers.
- Apply `rtlRow`/`rtlStyle` utilities for horizontal layouts to respect RTL.
- Avoid inline colors; pull from `theme.colors`.

## Testing & Linting
- Use TypeScript strict mode; run `npm run lint` and `npm run typecheck`.
- Prefer hooks for shared business logic; keep components lean and declarative.

## Documentation
- Update README when scripts or environment variables change.
- Document new components in the UI Kit preview when feasible to keep coverage high.
