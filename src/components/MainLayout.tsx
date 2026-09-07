import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useFandomData } from '../hooks/useFandomData';
import { InfoTab } from './InfoTab';
import { CoinTab } from './CoinTab';
import { ScoreTab } from './ScoreTab';
import { UpgradeTab } from './UpgradeTab';
import { ContributeTab } from './ContributeTab';
import { PrivacyPolicy } from './PrivacyPolicy';
import { TermsOfService } from './TermsOfService';
import { CreditsPage } from './CreditsPage';
import { AboutUsPage } from './AboutUsPage';
import { ComboCardGenerator } from './ComboCardGenerator';
import { SettingsPage } from './SettingsPage';
import { Moon, Sun, Info, ChevronUp, Home, LayoutDashboard, Calculator, TrendingUp, Image as ImageIcon, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from '../contexts/ToastContext';

export function MainLayout() {
  const { t, i18n } = useTranslation();
  
  const location = useLocation();
    const navigate = useNavigate();

  const [initialCombo, setInitialCombo] = useState<any>(null);

  const handleOpenComboCard = (combo: any) => {
    setInitialCombo(combo);
    navigate('/combo-cards');
  };
  
  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentView = ['upgrade', 'farming', 'privacy', 'terms', 'credits', 'about', 'combo-cards', 'settings'].includes(pathParts[0]) ? pathParts[0] : 'hub';
  const activeFarmingTab = (pathParts[0] === 'farming' && pathParts[1]) ? (pathParts[1] as 'info' | 'coin' | 'score' | 'contribute') : 'info';
  
  const scrollPositions = useRef<Record<string, number>>({});
  
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('farming_app_theme');
    if (saved) return saved === 'dark';
    return true; // Default to dark theme
  });
  
  const [isDeveloper, setIsDeveloper] = useState(() => {
    return localStorage.getItem('farming_app_developer') === 'true';
  });
  
  const toggleDeveloper = () => {
    const newDeveloperState = !isDeveloper;
    setIsDeveloper(newDeveloperState);
    localStorage.setItem('farming_app_developer', String(newDeveloperState));
    addToast(newDeveloperState ? t('mode.developer_unlocked', 'Developer mode unlocked') : 'Developer mode disabled', 'info');
  };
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
    if (!location.pathname.startsWith('/farming')) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length === 0) return;

    const validTopRoutes = ['upgrade', 'farming', 'privacy', 'terms', 'credits', 'about', 'combo-cards', 'settings'];
    const first = pathParts[0];

    if (!validTopRoutes.includes(first) || (first === 'combo-cards' && !isDeveloper)) {
      navigate('/', { replace: true });
      return;
    }

    if (first === 'farming') {
      const validFarmingTabs = ['info', 'coin', 'score', 'contribute'];
      if (pathParts.length > 1 && !validFarmingTabs.includes(pathParts[1])) {
        navigate('/', { replace: true });
        return;
      }
      if (pathParts.length > 2) {
        navigate('/', { replace: true });
        return;
      }
    } else {
      if (pathParts.length > 1) {
        navigate('/', { replace: true });
        return;
      }
    }
  }, [location.pathname, navigate, isDeveloper]);

  useEffect(() => {
    const savedLang = localStorage.getItem('farming_app_lang');
    if (savedLang && i18n.language !== savedLang) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  
  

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
    { id: 'contribute', label: t('tabs.contribute') }
  ] as const;

  const handleTabChange = (tabId: 'info' | 'coin' | 'score' | 'contribute') => {
    scrollPositions.current[activeFarmingTab] = window.scrollY;
    navigate(`/farming/${tabId}`);
    setTimeout(() => {
      window.scrollTo({ top: scrollPositions.current[tabId] || 0, behavior: 'instant' });
    }, 0);
  };

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-[var(--theme-accent)] selection:text-white">
      <header className="bg-[var(--theme-card)]/80 backdrop-blur-xl border-b border-[var(--theme-border)]/50 shadow-sm sticky top-0 z-50 transition-colors">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {currentView !== 'hub' && (
              <button
                onClick={() => navigate('/')}
                className="p-2 -ml-2 rounded-xl hover:bg-[var(--theme-bg)] transition-colors border border-transparent hover:border-[var(--theme-border)]/50 text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                title="Back to Hub"
              >
                <Home size={20} />
              </button>
            )}
            <div className="flex items-center">
              <h1 
                className="font-display text-xl sm:text-2xl font-bold bg-gradient-to-r from-[var(--theme-accent)] to-blue-500 dark:to-yellow-300 bg-clip-text text-transparent cursor-pointer select-none tracking-tight transition-opacity flex items-center gap-1.5"
                onClick={() => navigate('/')}
              >
                {t('app.title')}
              </h1>
              {currentView === 'farming' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Farming Calculators</span>}
              {currentView === 'upgrade' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Upgrade Costs</span>}
              {currentView === 'privacy' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Privacy Policy</span>}
              {currentView === 'terms' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Terms of Service</span>}
              {currentView === 'credits' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Credits</span>}
              {currentView === 'about' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">About Us</span>}
              {currentView === 'combo-cards' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Combo Cards (WIP)</span>}
              {currentView === 'settings' && <span className="ml-2 pl-2 border-l border-[var(--theme-border)] text-[var(--theme-muted)] text-sm sm:text-base font-normal">Settings</span>}
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl hover:bg-[var(--theme-bg)] transition-colors border border-transparent hover:border-[var(--theme-border)]/50 text-[var(--theme-muted)]"
              title="Toggle Theme"
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={() => navigate('/settings')}
              className={`p-2 rounded-xl hover:bg-[var(--theme-bg)] transition-colors border border-transparent hover:border-[var(--theme-border)]/50 ${currentView === 'settings' ? 'text-[var(--theme-fg)] border-[var(--theme-border)]/50' : 'text-[var(--theme-muted)]'}`}
              title="Settings"
            >
              <Settings size={18} />
            </button>
          </div>
        </div>
        {currentView === 'farming' && (
          <div className="max-w-5xl mx-auto px-4 flex gap-2 overflow-x-auto py-2 scrollbar-hide">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`relative px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors rounded-lg z-10 ${
                  activeFarmingTab === tab.id 
                    ? 'text-[var(--theme-accent)]' 
                    : 'text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/50'
                }`}
              >
                {activeFarmingTab === tab.id && (
                  <motion.div
                    layoutId="activeFarmingTab"
                    className="absolute inset-0 bg-[var(--theme-accent)]/10 rounded-lg -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-5xl mx-auto px-4 mt-4 w-full pb-4">
        {currentView === 'hub' && (
          <div className="flex flex-col gap-12 animate-in fade-in duration-500">
            <div className="text-center max-w-2xl mx-auto mt-4 sm:mt-8">
              <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-6 bg-gradient-to-br from-[var(--theme-fg)] to-[var(--theme-muted)] bg-clip-text text-transparent">
                {t('hub.hero.title', 'Master Your Subway Surfers City Journey')}
              </h1>
              <p className="text-lg text-[var(--theme-muted)] leading-relaxed">
                {t('hub.hero.subtitle', 'The ultimate toolkit for players. Calculate exact farming rates, plan your upgrades, and optimize your gameplay with community-driven data.')}
              </p>
            </div>
            
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${isDeveloper ? 'lg:grid-cols-3 max-w-4xl' : 'max-w-3xl'} gap-4 mx-auto w-full`}>
            <button
              onClick={() => navigate('/farming')}
              className="text-left p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] hover:shadow-md transition-all group relative flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-3 sm:hidden">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
                  <Calculator size={22} />
                </div>
                <h2 className="text-lg font-bold font-display">Farming Calculators</h2>
              </div>

              <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 items-center justify-center text-[var(--theme-accent)]">
                <Calculator size={24} />
              </div>

              <div className="w-full">
                <h2 className="hidden sm:block text-lg font-bold mb-1 font-display">Farming Calculators</h2>
                <p className="text-sm text-[var(--theme-muted)] leading-snug">
                  Calculate exact Coin and Score RPPM, view crowdsourced data, and contribute.
                </p>
              </div>
            </button>

            <button
              onClick={() => navigate('/upgrade')}
              className="text-left p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] hover:shadow-md transition-all group relative flex flex-col sm:flex-row items-start gap-3 sm:gap-4"
            >
              <div className="flex items-center gap-3 sm:hidden">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
                  <TrendingUp size={22} />
                </div>
                <h2 className="text-lg font-bold font-display">Upgrade Costs</h2>
              </div>

              <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 items-center justify-center text-[var(--theme-accent)]">
                <TrendingUp size={24} />
              </div>

              <div className="w-full">
                <h2 className="hidden sm:block text-lg font-bold mb-1 font-display">Upgrade Costs</h2>
                <p className="text-sm text-[var(--theme-muted)] leading-snug">
                  Plan upgrades. Calculate exact tokens and coins required for target levels.
                </p>
              </div>
            </button>
            
            {isDeveloper && (
              <button
                onClick={() => navigate('/combo-cards')}
                className="text-left p-5 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] hover:shadow-md transition-all group relative flex flex-col sm:flex-row items-start gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-center gap-3 sm:hidden">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
                    <ImageIcon size={22} />
                  </div>
                  <h2 className="text-lg font-bold font-display">Combo Cards (WIP)</h2>
                </div>

                <div className="hidden sm:flex w-12 h-12 shrink-0 rounded-xl bg-[var(--theme-accent)]/10 items-center justify-center text-[var(--theme-accent)]">
                  <ImageIcon size={24} />
                </div>

                <div className="w-full">
                  <h2 className="hidden sm:block text-lg font-bold mb-1 font-display">Combo Cards (WIP)</h2>
                  <p className="text-sm text-[var(--theme-muted)] leading-snug">
                    Generate shareable info cards for Surfer & Board combos.
                  </p>
                </div>
              </button>
            )}
          </div>
          </div>
        )}

        {currentView === 'farming' && (
          <div className="animate-in fade-in duration-500">
            <div className={activeFarmingTab === 'info' ? 'block' : 'hidden'}>
              <InfoTab isDeveloper={isDeveloper} />
            </div>
            <div className={activeFarmingTab === 'coin' ? 'block' : 'hidden'}>
              <CoinTab data={coinData} loading={loading} error={error} isDeveloper={isDeveloper} onOpenComboCard={handleOpenComboCard} />
            </div>
            <div className={activeFarmingTab === 'score' ? 'block' : 'hidden'}>
              <ScoreTab data={scoreData} loading={loading} error={error} isDeveloper={isDeveloper} onOpenComboCard={handleOpenComboCard} />
            </div>
            <div className={activeFarmingTab === 'contribute' ? 'block' : 'hidden'}>
              <ContributeTab />
            </div>
          </div>
        )}

        {currentView === 'upgrade' && (
          <div className="animate-in fade-in duration-500">
            <UpgradeTab />
          </div>
        )}

        {currentView === 'combo-cards' && (
          <div className="animate-in fade-in duration-500">
            <ComboCardGenerator scoreData={scoreData} coinData={coinData} initialCombo={initialCombo} />
          </div>
        )}
        
        {currentView === 'settings' && <SettingsPage isDark={isDark} setIsDark={setIsDark} />}
        {currentView === 'privacy' && <PrivacyPolicy />}
        {currentView === 'terms' && <TermsOfService />}
        {currentView === 'credits' && <CreditsPage onToggleDeveloper={toggleDeveloper} />}
        {currentView === 'about' && <AboutUsPage />}
      </main>

      <footer className="mt-4 border-t border-[var(--theme-border)]/50 bg-[var(--theme-card)]/30 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col items-center justify-center gap-2">
          <p className="text-sm font-medium text-[var(--theme-fg)] text-center">
            SSC Companion © 2026
          </p>
          <p className="text-sm text-[var(--theme-muted)] text-center">
            Not affiliated with SYBO Games or Kiloo.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4 text-sm text-[var(--theme-muted)] mt-1">
            <button onClick={() => navigate('/credits')} className="hover:text-[var(--theme-fg)] transition-colors">Credits</button>
            <span className="opacity-30">•</span>
            <button onClick={() => navigate('/about')} className="hover:text-[var(--theme-fg)] transition-colors">About Us</button>
            <span className="opacity-30">•</span>
            <button onClick={() => navigate('/privacy')} className="hover:text-[var(--theme-fg)] transition-colors">Privacy Policy</button>
            <span className="opacity-30">•</span>
            <button onClick={() => navigate('/terms')} className="hover:text-[var(--theme-fg)] transition-colors">Terms of Service</button>
          </div>
        </div>
      </footer>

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
