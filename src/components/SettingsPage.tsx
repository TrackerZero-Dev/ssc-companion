import React, { useState, useEffect } from 'react';
import { Settings, Database, Trash2, Moon, Sun, RefreshCw, Image as ImageIcon, FileText } from 'lucide-react';
import { isCacheEnabled, clearIDBCache, clearAllSessionCache, sweepExpiredLocalCache, CACHE_KEYS } from '../utils/cacheUtils';
import { useToast } from '../contexts/ToastContext';

interface SettingsPageProps {
  isDark: boolean;
  setIsDark: (v: boolean) => void;
}

export function SettingsPage({ isDark, setIsDark }: SettingsPageProps) {
  const [cacheEnabled, setCacheEnabled] = useState(true);
  const { addToast } = useToast();

  useEffect(() => {
    setCacheEnabled(isCacheEnabled());
    // Sweep any expired local storage records on mount
    sweepExpiredLocalCache();
  }, []);

  const toggleCache = (enabled: boolean) => {
    setCacheEnabled(enabled);
    localStorage.setItem(CACHE_KEYS.USE_CACHE, enabled ? 'true' : 'false');
    addToast(`Caching ${enabled ? 'enabled' : 'disabled'}.`);
  };

  const clearSessionCache = () => {
    clearAllSessionCache();
    addToast('Fandom session data cleared.');
  };

  const clearLocalCache = () => {
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (
        key && 
        (
          key === 'combo_registry' || 
          key.startsWith('combo_details_') || 
          key.startsWith('combo_perks_') ||
          key.startsWith('ssc_combo_') ||
          key === 'ssc_active_font' ||
          key === 'ssc_custom_fonts' ||
          key === 'ssc_custom_google_fonts'
        )
      ) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    addToast(`Cleared ${keysToRemove.length} local cache and combo settings items.`, 'success');
  };

  const clearImageCache = async () => {
    try {
      await clearIDBCache();
      addToast('Image cache cleared successfully.');
    } catch (e) {
      console.error("Failed to clear IDB", e);
      addToast('Failed to clear image cache.', 'error');
    }
  };

  const clearAllCaches = async () => {
    clearSessionCache();
    clearLocalCache();
    await clearImageCache();
    addToast('All caches completely cleared.', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div>
        <h1 className="text-4xl font-display font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-[var(--theme-muted)] text-lg">Manage your application preferences and storage.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Appearance */}
        <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[var(--theme-bg)] rounded-2xl">
              <Sun size={24} className="opacity-80" />
            </div>
            <h2 className="text-xl font-bold font-display">Appearance</h2>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-[var(--theme-bg)] rounded-2xl">
            <div>
              <p className="font-semibold">Dark Mode</p>
              <p className="text-sm opacity-60">Toggle dark theme</p>
            </div>
            <button
              onClick={() => setIsDark(!isDark)}
              className="relative inline-flex h-7 w-12 items-center rounded-full transition-colors"
              style={{ backgroundColor: isDark ? 'var(--theme-fg)' : 'rgba(0,0,0,0.2)' }}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-[var(--theme-bg)] transition-transform ${
                  isDark ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[var(--theme-bg)] rounded-2xl">
              <Settings size={24} className="opacity-80" />
            </div>
            <h2 className="text-xl font-bold font-display">Preferences</h2>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-[var(--theme-bg)] rounded-2xl">
            <div>
              <p className="font-semibold">Enable Caching</p>
              <p className="text-sm opacity-60">Store data locally for speed</p>
            </div>
            <button
              onClick={() => toggleCache(!cacheEnabled)}
              className="relative inline-flex h-7 w-12 items-center rounded-full transition-colors"
              style={{ backgroundColor: cacheEnabled ? 'var(--theme-fg)' : 'rgba(0,0,0,0.2)' }}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-[var(--theme-bg)] transition-transform ${
                  cacheEnabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Storage Management */}
      <div className="bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[var(--theme-bg)] rounded-2xl">
              <Database size={24} className="opacity-80" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display">Storage & Cache</h2>
              <p className="text-sm opacity-60">Manage your local data</p>
            </div>
          </div>
          
          <button
            onClick={clearAllCaches}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 rounded-xl font-semibold transition-colors text-sm"
          >
            <Trash2 size={16} /> Clear All
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="p-4 bg-[var(--theme-bg)] rounded-2xl flex flex-col gap-4">
            <div className="flex items-center gap-3 text-[var(--theme-fg)] opacity-80">
              <RefreshCw size={20} />
              <h3 className="font-semibold">Session Data</h3>
            </div>
            <p className="text-sm opacity-60 flex-1">Fandom lua tables for Coin and Score farming.</p>
            <button 
              onClick={clearSessionCache}
              className="w-full py-2 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-fg)] hover:text-[var(--theme-bg)] rounded-xl font-semibold transition-colors text-sm"
            >
              Clear Session
            </button>
          </div>

          <div className="p-4 bg-[var(--theme-bg)] rounded-2xl flex flex-col gap-4">
            <div className="flex items-center gap-3 text-[var(--theme-fg)] opacity-80">
              <FileText size={20} />
              <h3 className="font-semibold">Local Data</h3>
            </div>
            <p className="text-sm opacity-60 flex-1">Combo registry, card settings, custom themes & fonts.</p>
            <button 
              onClick={clearLocalCache}
              className="w-full py-2 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-fg)] hover:text-[var(--theme-bg)] rounded-xl font-semibold transition-colors text-sm"
            >
              Clear Local
            </button>
          </div>

          <div className="p-4 bg-[var(--theme-bg)] rounded-2xl flex flex-col gap-4">
            <div className="flex items-center gap-3 text-[var(--theme-fg)] opacity-80">
              <ImageIcon size={20} />
              <h3 className="font-semibold">Image Cache</h3>
            </div>
            <p className="text-sm opacity-60 flex-1">Base64 encoded images from the Fandom wiki.</p>
            <button 
              onClick={clearImageCache}
              className="w-full py-2 bg-[var(--theme-card)] border border-[var(--theme-border)] hover:bg-[var(--theme-fg)] hover:text-[var(--theme-bg)] rounded-xl font-semibold transition-colors text-sm"
            >
              Clear Images
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
