import React from 'react';
import { LanguageProvider } from './LanguageContext';
import { AuthProvider } from './AuthContext';
import { InsuranceProvider } from './InsuranceContext';

interface AppProviderProps {
  children: React.ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  return (
    <LanguageProvider>
      <AuthProvider>
        <InsuranceProvider>
          {children}
        </InsuranceProvider>
      </AuthProvider>
    </LanguageProvider>
  );
};

// Re-export hooks for convenience
export { useLanguage } from './LanguageContext';
export { useAuth } from './AuthContext';
export { useInsurance } from './InsuranceContext';
