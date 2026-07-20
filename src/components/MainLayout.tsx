import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useFandomData } from '../hooks/useFandomData';
import { InfoTab } from './InfoTab';
import { CoinTab } from './CoinTab';
import { ScoreTab } from './ScoreTab';
import { UpgradeTab } from './UpgradeTab';
import { ContributeTab } from './ContributeTab';
import { Moon, Sun, Info, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CreditsModal } from './CreditsModal';
import { useToast } from '../contexts/ToastContext';

export function MainLayout() {
  const { t, i18n } = useTranslation();
  
  const [activeTab, setActiveTab] = useState<'info' | 'coin' | 'score' | 'upgrade' | 'contribute'>(() => {
    return (localStorage.getItem('farming_app_tab') as 'info' | 'coin' | 'score' | 'upgrade' | 'contribute') || 'info';
  });
  
  const scrollPositions = useRef<Record<string, number>>({});
  
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('farming_app_theme');
    if (saved) return saved === 'dark';
    return true; // Default to dark theme
  });
  
  const [isContributor, setIsContributor] = useState(() => {
    return localStorage.getItem('farming_app_contributor') === 'true';
  });
  
  const [tapCount, setTapCount] = useState(0);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const { addToast } = useToast();
  
  const { coinData, scoreData, loading, error } = useFandomData();

  const [showGoToTop, setShowGoToTop] = useState(false);

  const handleGoToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowGoToTop(true);
      } else {
        setShowGoToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedLang = localStorage.getItem('farming_app_lang');
    if (savedLang && i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  useEffect(() => {
    localStorage.setItem('farming_app_tab', activeTab);
  }, [activeTab]);

  useEffect(() => {
    if (tapCount >= 5) {
      const newContributorState = !isContributor;
      setIsContributor(newContributorState);
      localStorage.setItem('farming_app_contributor', String(newContributorState));
      addToast(newContributorState ? t('mode.contributor_unlocked') : 'Contributor mode disabled', 'info');
      setTapCount(0);
    }
  }, [tapCount, isContributor]);

  const handleHeaderClick = () => {
    setTapCount(prev => prev + 1);
    setTimeout(() => {
      setTapCount(0);
    }, 1000);
  };

  useEffect(() => {
    localStorage.setItem('farming_app_theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const tabs = [
    { id: 'info', label: t('tabs.info') },
    { id: 'coin', label: t('tabs.coin') },
    { id: 'score', label: t('tabs.score') },
    { id: 'upgrade', label: t('tabs.upgrade') },
    { id: 'contribute', label: t('tabs.contribute') }
  ] as const;

  const handleTabChange = (tabId: 'info' | 'coin' | 'score' | 'upgrade' | 'contribute') => {
    scrollPositions.current[activeTab] = window.scrollY;
    setActiveTab(tabId);
    setTimeout(() => {
      window.scrollTo({ top: scrollPositions.current[tabId] || 0, behavior: 'instant' });
    }, 0);
  };

  return (
    <div className="min-h-screen pb-20 relative selection:bg-[var(--theme-accent)] selection:text-white">
      <header className="bg-[var(--theme-card)]/80 backdrop-blur-xl border-b border-[var(--theme-border)]/50 shadow-sm sticky top-0 z-50 transition-colors">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 
            className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-[var(--theme-accent)] to-blue-500 dark:to-yellow-300 bg-clip-text text-transparent cursor-pointer select-none tracking-tight hover:opacity-80 transition-opacity flex items-center gap-1.5"
            onClick={handleHeaderClick}
          >
            {t('app.title')}
          </h1>
          <div className="flex items-center gap-2 sm:gap-4">
            <button
              onClick={() => setIsCreditsOpen(true)}
              className="p-2 rounded-xl hover:bg-[var(--theme-bg)] transition-colors border border-transparent hover:border-[var(--theme-border)]/50 text-[var(--theme-muted)]"
              title="Credits"
            >
              <Info size={18} />
            </button>
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl hover:bg-[var(--theme-bg)] transition-colors border border-transparent hover:border-[var(--theme-border)]/50 text-[var(--theme-muted)]"
              title="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4 flex gap-2 overflow-x-auto py-2 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`relative px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors rounded-lg z-10 ${
                activeTab === tab.id 
                  ? 'text-[var(--theme-accent)]' 
                  : 'text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/50'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[var(--theme-accent)]/10 rounded-lg -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-8 sm:mt-12">
        <div className={activeTab === 'info' ? 'block' : 'hidden'}>
          <InfoTab isContributor={isContributor} />
        </div>
        <div className={activeTab === 'coin' ? 'block' : 'hidden'}>
          <CoinTab data={coinData} loading={loading} error={error} isContributor={isContributor} />
        </div>
        <div className={activeTab === 'score' ? 'block' : 'hidden'}>
          <ScoreTab data={scoreData} loading={loading} error={error} isContributor={isContributor} />
        </div>
        <div className={activeTab === 'upgrade' ? 'block' : 'hidden'}>
          <UpgradeTab />
        </div>
        <div className={activeTab === 'contribute' ? 'block' : 'hidden'}>
          <ContributeTab />
        </div>
      </main>
      
      <CreditsModal isOpen={isCreditsOpen} onClose={() => setIsCreditsOpen(false)} />

      <button
        onClick={handleGoToTop}
        className={`fixed bottom-6 right-6 z-50 p-3.5 rounded-full shadow-lg border flex items-center justify-center cursor-pointer transition-all duration-300 ease-out transform ${
          showGoToTop 
            ? 'opacity-100 translate-y-0 pointer-events-auto scale-100' 
            : 'opacity-0 translate-y-3 pointer-events-none scale-90'
        } bg-[var(--theme-card)] border-[var(--theme-border)] text-[var(--theme-fg)] hover:bg-[var(--theme-bg)] shadow-black/10 hover:scale-105 active:scale-95`}
        title={t('btn.gototop')}
      >
        <ChevronUp size={22} />
      </button>
    </div>
  );
}
