import React, { createContext, useContext, useMemo, useState } from 'react';

export type UserRole = 'importer' | 'driver' | 'warehouse' | 'buyer' | 'admin';
export type LanguageCode = 'en' | 'fa' | 'ps';

type AppStateContextValue = {
  role: UserRole;
  language: LanguageCode;
  setRole: (role: UserRole) => void;
  setLanguage: (language: LanguageCode) => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('importer');
  const [language, setLanguage] = useState<LanguageCode>('en');

  const value = useMemo(() => ({ role, language, setRole, setLanguage }), [role, language]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return context;
}

export const roleLabels: Record<UserRole, string> = {
  importer: 'Importer',
  driver: 'Driver',
  warehouse: 'Warehouse',
  buyer: 'Buyer',
  admin: 'Admin'
};
