import { useState, useCallback, useRef, useEffect } from 'react';
import { Device } from '../../data/parsers/router-html-parser';
import { RouterRepository } from '../../data/repositories/router-repository-impl';
import { useInterval } from 'use-interval';

export interface DevicesState {
  devices: Device[];
  isLoading: boolean;
  error: string | null;
  lastUpdated: number;
}

export const useDevicesCubit = (repository: RouterRepository | null) => {
  const [state, setState] = useState<DevicesState>({
    devices: [],
    isLoading: false,
    error: null,
    lastUpdated: Date.now(),
  });

  // Thread-safe loading (Issue #7)
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadDevices = useCallback(async (forceRefresh = false) => {
    if (!repository) return;

    // Cancel previous request if any
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const devices = await repository.getDevices();
      setState({
        devices,
        isLoading: false,
        error: null,
        lastUpdated: Date.now(),
      });
    } catch (e: any) {
      if (e.name === 'AbortError') return;
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: e.message === 'no_wifi' ? 'noWifi' : 'connectionError',
      }));
    }
  }, [repository]);

  // Polling logic (Issue #6)
  const [isPolling, setIsPolling] = useState(false);
  
  useInterval(() => {
    if (isPolling) {
      loadDevices();
    }
  }, 30000);

  const startPolling = () => setIsPolling(true);
  const stopPolling = () => setIsPolling(false);

  return {
    state,
    loadDevices,
    startPolling,
    stopPolling,
  };
};
