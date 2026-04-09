import { useState, useCallback, useEffect } from 'react';
import { RouterRepository } from '../../data/repositories/router-repository-impl';
import { SecureStorage } from '../../core/security/secure-storage';
import { DioClient } from '../../core/network/dio-client';

export interface RouterState {
  isAuthenticated: boolean;
  isAuthReady: boolean;
  error: string | null;
  settings: {
    ip: string;
    user: string;
  } | null;
}

export const useRouterCubit = () => {
  const [state, setState] = useState<RouterState>({
    isAuthenticated: false,
    isAuthReady: false,
    error: null,
    settings: null,
  });

  const [repository, setRepository] = useState<RouterRepository | null>(null);

  // Initialize from storage
  useEffect(() => {
    const ip = localStorage.getItem('router_ip');
    const user = localStorage.getItem('router_user');
    const pass = SecureStorage.get('router_pass');

    if (ip && user && pass) {
      const repo = new RouterRepository(`http://${ip}`);
      setRepository(repo);
      setState({
        isAuthenticated: true,
        isAuthReady: true,
        error: null,
        settings: { ip, user },
      });
    } else {
      setState(prev => ({ ...prev, isAuthReady: true }));
    }
  }, []);

  // Listen for session expiry (Issue #4)
  useEffect(() => {
    const sub = DioClient.sessionExpiredStream.subscribe(() => {
      setState(prev => ({ ...prev, isAuthenticated: false, error: 'sessionExpired' }));
    });
    return () => sub.unsubscribe();
  }, []);

  const login = useCallback(async (ip: string, user: string, pass: string) => {
    const repo = new RouterRepository(`http://${ip}`);
    const success = await repo.login(ip, user, pass);

    if (success) {
      localStorage.setItem('router_ip', ip);
      localStorage.setItem('router_user', user);
      SecureStorage.save('router_pass', pass);
      
      setRepository(repo);
      setState({
        isAuthenticated: true,
        isAuthReady: true,
        error: null,
        settings: { ip, user },
      });
    } else {
      setState(prev => ({ ...prev, error: 'invalidCredentials' }));
    }
    return success;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('router_ip');
    localStorage.removeItem('router_user');
    SecureStorage.remove('router_pass');
    setRepository(null);
    setState({
      isAuthenticated: false,
      isAuthReady: true,
      error: null,
      settings: null,
    });
  }, []);

  return {
    state,
    repository,
    login,
    logout,
  };
};
