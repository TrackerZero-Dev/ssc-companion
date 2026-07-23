import React, { useState } from 'react';
import { Heart, Code2, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function CreditsPage({ onToggleDeveloper }: { onToggleDeveloper?: () => void }) {
  const { t } = useTranslation();
  const [tapCount, setTapCount] = useState(0);

  const handleCodeClick = () => {
    setTapCount(p => p + 1);
    if (tapCount + 1 >= 5) {
      onToggleDeveloper?.();
      setTapCount(0);
    }
    setTimeout(() => setTapCount(0), 1000);
  };

  return (
    <div className="max-w-3xl mx-auto pb-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4 text-rose-500">
        <Heart size={32} />
        <h1 className="text-3xl font-display font-bold text-[var(--theme-fg)]">{t('credits.title', 'Credits')}</h1>
      </div>
      
      <div className="space-y-8">
        <div className="space-y-3">
          <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--theme-muted)] flex items-center gap-2">
            <Code2 size={16} onClick={handleCodeClick} className="cursor-pointer hover:text-[var(--theme-accent)] transition-colors" />
            {t('credits.developer', 'Developer')}
          </h3>
          <div className="p-4 bg-[var(--theme-card)] rounded-xl border border-[var(--theme-border)] font-medium">
            TrackerZero
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--theme-muted)] flex items-center gap-2">
            <Database size={16} />
            {t('credits.contributors', 'Stats Contributors')}
          </h3>
          <div className="p-4 bg-[var(--theme-card)] rounded-xl border border-[var(--theme-border)] flex flex-col gap-2 font-medium">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              Zae Simpson
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              Dispacho
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              u/AxeCell97
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--theme-accent)]" />
              u/Think_Primary1826
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}