import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowLeft, Globe, Moon, Sun, Info, ShieldCheck, Settings } from 'lucide-react';
import { useApp } from '../../App';

const SettingsPage = () => {
  const { t, i18n } = useTranslation();
  const { routerCubit } = useApp();

  const toggleLanguage = () => {
    const next = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(next);
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414]">
      <header className="bg-white border-b border-[#141414] px-6 py-4 flex items-center gap-4 sticky top-0 z-10">
        <button 
          onClick={() => window.location.href = '/devices'}
          className="p-2 border border-[#141414] hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <h1 className="font-serif italic text-xl leading-none">{t('settings')}</h1>
      </header>

      <main className="p-6 max-w-2xl mx-auto space-y-8">
        {/* Router Info */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Info size={14} className="opacity-40" />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">System Information</h3>
          </div>
          <div className="bg-white border border-[#141414] divide-y divide-[#141414]">
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs font-mono opacity-60 uppercase">{t('routerIp')}</span>
              <span className="font-mono font-bold">{routerCubit.state.settings?.ip}</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs font-mono opacity-60 uppercase">{t('username')}</span>
              <span className="font-mono font-bold">{routerCubit.state.settings?.user}</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-xs font-mono opacity-60 uppercase">{t('firmware')}</span>
              <span className="font-mono font-bold">V100R001C01B030</span>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Settings size={14} className="opacity-40" />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Preferences</h3>
          </div>
          <div className="bg-white border border-[#141414] divide-y divide-[#141414]">
            <button 
              onClick={toggleLanguage}
              className="w-full p-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Globe size={18} className="opacity-60" />
                <span className="text-sm font-bold">{t('language')}</span>
              </div>
              <span className="font-mono text-xs uppercase bg-[#141414] text-white px-2 py-1">
                {i18n.language === 'ar' ? 'العربية' : 'English'}
              </span>
            </button>
            
            <div className="w-full p-4 flex justify-between items-center opacity-50 cursor-not-allowed">
              <div className="flex items-center gap-3">
                <Moon size={18} className="opacity-60" />
                <span className="text-sm font-bold">{t('theme')}</span>
              </div>
              <span className="font-mono text-xs uppercase border border-[#141414] px-2 py-1">
                {t('light')}
              </span>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <ShieldCheck size={14} className="opacity-40" />
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-40">Security</h3>
          </div>
          <div className="bg-white border border-[#141414] p-6 text-center space-y-4">
            <p className="text-xs opacity-60 leading-relaxed">
              Your credentials are encrypted using AES-256 before being stored locally on this device.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-[10px] uppercase font-bold tracking-wider">
              <ShieldCheck size={12} />
              Encryption Active
            </div>
          </div>
        </section>

        <div className="pt-8 text-center opacity-20">
          <p className="font-serif italic text-sm">Crafted for Huawei HG531 V1</p>
          <p className="font-mono text-[9px] mt-1 uppercase tracking-widest">© 2026 WiFi Manager Project</p>
        </div>
      </main>
    </div>
  );
};

export default SettingsPage;
