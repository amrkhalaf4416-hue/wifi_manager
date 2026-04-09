import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RefreshCw, Smartphone, Laptop, Tv, HelpCircle, 
  ShieldAlert, Activity, Settings, LogOut, Wifi,
  ArrowDown, ArrowUp
} from 'lucide-react';
import { useApp } from '../../App';
import { useDevicesCubit } from '../hooks/use-devices-cubit';

const DevicesPage = () => {
  const { t } = useTranslation();
  const { routerCubit } = useApp();
  const { state, loadDevices, startPolling, stopPolling } = useDevicesCubit(routerCubit.repository);
  const [secondsSinceUpdate, setSecondsSinceUpdate] = useState(0);

  useEffect(() => {
    loadDevices();
    startPolling();
    return () => stopPolling();
  }, [loadDevices, startPolling, stopPolling]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsSinceUpdate(Math.floor((Date.now() - state.lastUpdated) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [state.lastUpdated]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'phone': return <Smartphone size={18} />;
      case 'laptop': return <Laptop size={18} />;
      case 'tv': return <Tv size={18} />;
      default: return <HelpCircle size={18} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414]">
      {/* Header */}
      <header className="bg-white border-b border-[#141414] px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#141414] flex items-center justify-center">
            <Wifi className="text-white" size={20} />
          </div>
          <div>
            <h1 className="font-serif italic text-xl leading-none">{t('devices')}</h1>
            <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">
              {t('lastUpdate', { time: secondsSinceUpdate })}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => loadDevices(true)}
            className={`p-2 border border-[#141414] hover:bg-gray-100 transition-colors ${state.isLoading ? 'animate-spin' : ''}`}
          >
            <RefreshCw size={18} />
          </button>
          <button 
            onClick={() => window.location.href = '/settings'}
            className="p-2 border border-[#141414] hover:bg-gray-100 transition-colors"
          >
            <Settings size={18} />
          </button>
          <button 
            onClick={() => routerCubit.logout()}
            className="p-2 border border-[#141414] hover:bg-red-50 text-red-600 transition-colors"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <main className="p-6 max-w-4xl mx-auto space-y-8">
        {/* Stats Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-[#141414] p-4 shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2 font-mono">{t('stats')}</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-mono font-bold">{state.devices.length}</span>
              <span className="text-[10px] uppercase opacity-50 mb-1">Nodes</span>
            </div>
          </div>
          <div className="bg-white border border-[#141414] p-4 shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2 font-mono">{t('download')}</p>
            <div className="flex items-center gap-2 text-green-600">
              <ArrowDown size={20} />
              <span className="text-2xl font-mono font-bold">1.2</span>
              <span className="text-[10px] uppercase opacity-50 mb-1">Mbps</span>
            </div>
          </div>
          <div className="bg-white border border-[#141414] p-4 shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2 font-mono">{t('upload')}</p>
            <div className="flex items-center gap-2 text-blue-600">
              <ArrowUp size={20} />
              <span className="text-2xl font-mono font-bold">0.4</span>
              <span className="text-[10px] uppercase opacity-50 mb-1">Mbps</span>
            </div>
          </div>
        </div>

        {/* Device List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] opacity-40">Network Inventory</h3>
            <div className="h-[1px] flex-1 bg-[#141414] opacity-10 mx-4" />
          </div>

          <div className="grid gap-3">
            <AnimatePresence mode="popLayout">
              {state.devices.map((device) => (
                <motion.div
                  key={device.mac}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-white border border-[#141414] p-4 flex items-center justify-between hover:bg-[#141414] hover:text-white transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 border border-current flex items-center justify-center opacity-80">
                      {getIcon(device.type)}
                    </div>
                    <div>
                      <h4 className="font-bold tracking-tight">{device.name}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-mono opacity-50">{device.ip}</span>
                        <span className="text-[10px] font-mono opacity-50">{device.mac}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-[10px] font-mono opacity-50 uppercase tracking-tighter">Signal</p>
                      <p className="font-mono text-xs">{device.rssi}</p>
                    </div>
                    <button className="p-2 border border-current opacity-30 group-hover:opacity-100 hover:bg-white hover:text-[#141414] transition-all">
                      <ShieldAlert size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {state.devices.length === 0 && !state.isLoading && (
              <div className="py-12 text-center border border-dashed border-[#141414] opacity-30">
                <p className="font-mono text-xs uppercase tracking-widest">No active connections found</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Error Toast */}
      <AnimatePresence>
        {state.error && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-3 shadow-xl flex items-center gap-3 font-mono text-xs uppercase tracking-widest"
          >
            <ShieldAlert size={18} />
            {t(state.error)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DevicesPage;
