import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Shield, Globe, User, Lock, ArrowRight } from 'lucide-react';
import { useApp } from '../../App';

const LoginPage = () => {
  const { t } = useTranslation();
  const { routerCubit } = useApp();
  const [ip, setIp] = useState('192.168.1.1');
  const [user, setUser] = useState('admin');
  const [pass, setPass] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await routerCubit.login(ip, user, pass);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#E4E3E0] p-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-md bg-white border border-[#141414] shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] p-8"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-[#141414] flex items-center justify-center">
            <Shield className="text-white" size={20} />
          </div>
          <div>
            <h2 className="font-serif italic text-xl leading-none">Access Control</h2>
            <p className="text-[10px] uppercase tracking-widest opacity-50 mt-1">Router Authentication</p>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-mono opacity-60">{t('routerIp')}</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" size={16} />
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#141414] font-mono text-sm focus:outline-none focus:bg-gray-50"
                placeholder="192.168.1.1"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-mono opacity-60">{t('username')}</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" size={16} />
              <input
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#141414] font-mono text-sm focus:outline-none focus:bg-gray-50"
                placeholder="admin"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] uppercase tracking-wider font-mono opacity-60">{t('password')}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 opacity-30" size={16} />
              <input
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-[#141414] font-mono text-sm focus:outline-none focus:bg-gray-50"
                placeholder="••••••••"
              />
            </div>
          </div>

          {routerCubit.state.error && (
            <p className="text-red-600 text-xs font-mono uppercase tracking-tighter">
              Error: {t(routerCubit.state.error)}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#141414] text-white py-4 font-mono uppercase tracking-widest text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors disabled:opacity-50"
          >
            {isLoading ? t('loading') : t('loginButton')}
            {!isLoading && <ArrowRight size={18} />}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-dashed border-[#141414] opacity-30 text-[9px] font-mono uppercase text-center">
          Huawei HG531 V1 • Production Grade • v1.0.0
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
