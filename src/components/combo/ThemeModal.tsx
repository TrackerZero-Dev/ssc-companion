import React from 'react';
import { Palette, X, Settings2, Check } from 'lucide-react';
import { CardTheme, PREMIUM_THEMES } from '../../lib/themes';

export interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  customTheme: CardTheme;
  setCustomTheme: (theme: CardTheme) => void;
}

export function ThemeModal({
  isOpen,
  onClose,
  selectedThemeId,
  onSelectThemeId,
  customTheme,
  setCustomTheme
}: ThemeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-fg)] rounded-3xl p-6 w-full max-w-2xl shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Palette size={24} /> Theme Gallery
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-[var(--theme-bg)] rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {PREMIUM_THEMES.map(theme => (
            <button
              key={theme.id}
              onClick={() => onSelectThemeId(theme.id)}
              className={`relative flex flex-col items-start p-3 rounded-2xl border-2 transition-all ${
                selectedThemeId === theme.id 
                  ? 'border-[var(--theme-accent)] shadow-md scale-105' 
                  : 'border-[var(--theme-border)] hover:border-[var(--theme-accent)]/50'
              }`}
              style={{ background: theme.background }}
            >
              <div 
                className="w-full h-16 rounded-xl mb-3 flex items-center justify-center shadow-inner" 
                style={{ background: theme.cardBg, borderColor: theme.borderColor, borderWidth: 1 }}
              >
                {selectedThemeId === theme.id && (
                  <div className="bg-[var(--theme-accent)] text-white p-1 rounded-full shadow-lg">
                    <Check size={16} />
                  </div>
                )}
              </div>
              <span className="font-bold text-sm w-full text-left truncate" style={{ color: theme.color }}>
                {theme.name}
              </span>
            </button>
          ))}
        </div>

        <div className="border-t border-[var(--theme-border)] pt-6 mt-2 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Settings2 size={20} /> Custom Palette
            </h3>
            <button 
              onClick={() => onSelectThemeId('custom')}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${
                selectedThemeId === 'custom' 
                  ? 'bg-[var(--theme-accent)] text-white' 
                  : 'bg-[var(--theme-bg)] hover:bg-[var(--theme-border)]'
              }`}
            >
              Use Custom
            </button>
          </div>
          
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-opacity ${
            selectedThemeId === 'custom' ? 'opacity-100' : 'opacity-50 pointer-events-none'
          }`}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold opacity-80">Background</label>
              <input 
                type="text" 
                value={customTheme.background} 
                onChange={e => setCustomTheme({...customTheme, background: e.target.value})} 
                className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]" 
                placeholder="e.g. #ff0000 or linear-gradient(...)" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold opacity-80">Card Background</label>
              <input 
                type="text" 
                value={customTheme.cardBg} 
                onChange={e => setCustomTheme({...customTheme, cardBg: e.target.value})} 
                className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]" 
                placeholder="e.g. rgba(255,255,255,0.5)" 
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold opacity-80">Text Color</label>
              <input 
                type="color" 
                value={customTheme.color} 
                onChange={e => setCustomTheme({...customTheme, color: e.target.value})} 
                className="w-full h-10 rounded-lg cursor-pointer bg-transparent border-0" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
