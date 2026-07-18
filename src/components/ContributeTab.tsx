import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from './ui/index';
import { HeartHandshake, AlertTriangle, ListChecks, Target, Heart, MessageSquare } from 'lucide-react';

export function ContributeTab() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold text-[var(--theme-fg)]">
              {t('contribute.title')}
            </h2>
            <p className="text-[var(--theme-muted)] text-base">
              {t('contribute.intro')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <ListChecks size={20} />
                {t('contribute.rules_title')}
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-[var(--theme-fg)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <span>{t('contribute.rule1')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[var(--theme-fg)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <span>{t('contribute.rule2')}</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-[var(--theme-fg)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                  <span>{t('contribute.rule3')}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-blue-600 dark:text-blue-400">
                <Target size={20} />
                {t('contribute.priority_title')}
              </h3>
              <p className="text-sm text-[var(--theme-fg)] leading-relaxed">
                {t('contribute.priority_desc')}
              </p>
            </div>
          </div>

          <div className="bg-[var(--theme-bg)] rounded-xl p-5 border border-[var(--theme-border)] space-y-4">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-[var(--theme-fg)]">
              <HeartHandshake size={20} className="text-[var(--theme-accent)]" />
              {t('contribute.data_title')}
            </h3>
            <p className="text-sm text-[var(--theme-muted)] mb-2">
              {t('contribute.data_desc')}
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-[var(--theme-fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] mt-1.5 shrink-0" />
                <span><strong className="text-[var(--theme-fg)] font-semibold">Coin Farming:</strong> Surfer Name, Board Name, Duration, Total Coins.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-[var(--theme-fg)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)] mt-1.5 shrink-0" />
                <span><strong className="text-[var(--theme-fg)] font-semibold">Score Farming:</strong> Surfer Name & Level, Board Name & Level, Stars Collected, Global Bonus %, Duration, Final Score.</span>
              </li>
            </ul>
          </div>

          <div className="bg-rose-500/10 rounded-xl p-5 border border-rose-500/20">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-rose-600 dark:text-rose-400 mb-2">
              <AlertTriangle size={20} />
              {t('contribute.critical_title')}
            </h3>
            <p className="text-sm text-rose-700 dark:text-rose-300 font-medium">
              {t('contribute.critical_desc')}
            </p>
          </div>

          <div className="bg-blue-500/10 rounded-xl p-5 border border-blue-500/20 space-y-4">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <MessageSquare size={20} />
              {t('contribute.contact_title')}
            </h3>
            <p className="text-sm text-[var(--theme-fg)]">
              {t('contribute.contact_desc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="https://subway-surfer-city.fandom.com/wiki/Message_Wall:Tracker0Zero"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00D6D6] hover:bg-[#00D6D6]/90 text-slate-900 rounded-xl font-medium transition-colors flex-1 shadow-sm"
              >
                <MessageSquare size={18} />
                Message Tracker0Zero
              </a>
              <a 
                href="https://subway-surfer-city.fandom.com/wiki/Message_Wall:Zae_Simpson"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00D6D6] hover:bg-[#00D6D6]/90 text-slate-900 rounded-xl font-medium transition-colors flex-1 shadow-sm"
              >
                <MessageSquare size={18} />
                Message Zae_Simpson
              </a>
            </div>
          </div>

          <div className="pt-4 flex items-center justify-center gap-2 text-[var(--theme-muted)] text-sm font-medium">
            <Heart size={16} className="text-rose-500 animate-pulse" />
            <span>{t('contribute.thanks')}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
