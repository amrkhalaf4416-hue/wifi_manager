import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { useRouterCubit } from '../../presentation/hooks/use-router-cubit';
import LoginPage from '../../presentation/pages/LoginPage';
import DevicesPage from '../../presentation/pages/DevicesPage';
import SettingsPage from '../../presentation/pages/SettingsPage';
import SplashPage from '../../presentation/pages/SplashPage';

const AppRouter = () => {
  const { state } = useRouterCubit();

  if (!state.isAuthReady) {
    return <SplashPage />;
  }

  const router = createBrowserRouter([
    {
      path: '/login',
      element: !state.isAuthenticated ? <LoginPage /> : <Navigate to="/devices" />,
    },
    {
      path: '/devices',
      element: state.isAuthenticated ? <DevicesPage /> : <Navigate to="/login" />,
    },
    {
      path: '/settings',
      element: state.isAuthenticated ? <SettingsPage /> : <Navigate to="/login" />,
    },
    {
      path: '*',
      element: <Navigate to={state.isAuthenticated ? "/devices" : "/login"} />,
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
