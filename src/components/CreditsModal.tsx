import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Code2, Database } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function CreditsModal({ isOpen, onClose, onToggleDeveloper }: { isOpen: boolean, onClose: () => void, onToggleDeveloper?: () => void }) {
  const [tapCount, setTapCount] = React.useState(0);
  const handleCodeClick = () => {
    setTapCount(p => p + 1);
    if (tapCount + 1 >= 5) {
      onToggleDeveloper?.();
      setTapCount(0);
    }
    setTimeout(() => setTapCount(0), 1000);
  };
  const { t } = useTranslation();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-md bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl shadow-2xl z-[101] overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-[var(--theme-border)]/50 bg-[var(--theme-bg)]/30">
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Heart size={20} className="text-rose-500" />
                {t('credits.title', 'Credits')}
              </h2>
              <button 
                onClick={onClose}
                className="p-2 -mr-2 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] hover:bg-[var(--theme-bg)] rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="space-y-3">
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--theme-muted)] flex items-center gap-2">
                  <Code2 size={16} onClick={handleCodeClick} className="cursor-pointer hover:text-[var(--theme-accent)] transition-colors" />
                  {t('credits.developer', 'Developer')}
                </h3>
                <div className="p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)] font-medium">
                  TrackerZero
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-[var(--theme-muted)] flex items-center gap-2">
                  <Database size={16} />
                  {t('credits.contributors', 'Stats Contributors')}
                </h3>
                <div className="p-4 bg-[var(--theme-bg)] rounded-xl border border-[var(--theme-border)] flex flex-col gap-2 font-medium">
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
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
