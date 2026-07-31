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
                href="https://discordapp.com/users/1486581354194796566"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-medium transition-colors flex-1 shadow-sm"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                </svg>
                TrackerZero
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
