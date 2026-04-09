import React, { createContext, useContext, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Capacitor } from '@capacitor/core';
import './core/i18n/config';
import AppRouter from './core/router/app-router';
import { useRouterCubit } from './presentation/hooks/use-router-cubit';

interface AppContextType {
  routerCubit: ReturnType<typeof useRouterCubit>;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export default function App() {
  const routerCubit = useRouterCubit();
  const { i18n } = useTranslation();

  useEffect(() => {
    const initNative = async () => {
      if (Capacitor.isNativePlatform()) {
        try {
          await StatusBar.setStyle({ style: Style.Light });
          await StatusBar.setBackgroundColor({ color: '#ffffff' });
          await SplashScreen.hide();
        } catch (e) {
          console.warn('Capacitor plugins not available:', e);
        }
      }
    };
    initNative();
  }, []);

  // Handle RTL/LTR based on language
  const direction = i18n.language === 'ar' ? 'rtl' : 'ltr';

  return (
    <AppContext.Provider value={{ routerCubit }}>
      <div dir={direction} className="min-h-screen bg-gray-50 font-sans">
        <AppRouter />
      </div>
    </AppContext.Provider>
  );
}
