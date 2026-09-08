import React from 'react';
import { CardTheme, PREMIUM_THEMES } from '../../lib/themes';
import { FontItem } from '../../lib/fonts';
import { 
  X, 
  Plus, 
  Trash2, 
  Copy, 
  Check, 
  Wand2, 
  Settings2
} from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { FontDropdown } from './FontDropdown';

export interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  customThemes: CardTheme[];
  setCustomThemes: React.Dispatch<React.SetStateAction<CardTheme[]>>;
  allThemes?: CardTheme[];
}

export function ThemeModal({
  isOpen,
  onClose,
  selectedThemeId,
  onSelectThemeId,
  customThemes,
  setCustomThemes,
  allThemes,
}: ThemeModalProps) {
  const { addToast } = useToast();

  if (!isOpen) return null;

  const themesList = allThemes || [...PREMIUM_THEMES, ...customThemes];
  const selectedTheme = themesList.find(t => t.id === selectedThemeId) || PREMIUM_THEMES[0];
  const isSelectedCustom = selectedTheme.isCustom;

  const handleDuplicate = (e: React.MouseEvent, theme: CardTheme) => {
    e.stopPropagation();
    const newId = 'custom_' + Date.now();
    const newTheme: CardTheme = { 
      ...theme, 
      id: newId, 
      name: theme.name.replace(' (Saved)', '') + ' (Saved)', 
      isCustom: true,
      isDynamic: false
    };
    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return [...list, newTheme];
    });
    onSelectThemeId(newId);
    addToast({
      type: 'success',
      title: 'Theme Saved',
      message: `Snapshot of "${theme.name}" saved to Custom Themes!`,
    });
  };

  const handleCreateNew = () => {
    const newId = 'custom_' + Date.now();
    const newTheme: CardTheme = {
      id: newId,
      name: `Custom Theme ${customThemes.length + 1}`,
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      cardBg: 'rgba(30, 41, 59, 0.7)',
      borderColor: 'rgba(255, 255, 255, 0.15)',
      color: '#f8fafc',
      isCustom: true,
      fontFamily: "'Inter', sans-serif"
    };
    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return [...list, newTheme];
    });
    onSelectThemeId(newId);
    addToast({
      type: 'success',
      title: 'Theme Created',
      message: `Created "${newTheme.name}"!`,
    });
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setCustomThemes(prev => prev.filter(t => t.id !== id));
    if (selectedThemeId === id) {
      onSelectThemeId(PREMIUM_THEMES[0].id);
    }
    addToast({
      type: 'info',
      title: 'Theme Deleted',
      message: 'Custom theme removed.',
    });
  };

  const handleUpdate = (key: keyof CardTheme, val: string) => {
    setCustomThemes(prev => prev.map(t => {
      if (t.id === selectedThemeId) {
        return { ...t, [key]: val };
      }
      return t;
    }));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-fg)] rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-[var(--theme-border)] shrink-0">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Theme Studio</h2>
            <p className="text-sm text-[var(--theme-muted)]">Select from presets, tune dynamic colors, or customize typography</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[var(--theme-bg)] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-8">
          
          {/* Preset / Custom Themes Gallery */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Themes Gallery</h3>
              <button 
                onClick={handleCreateNew}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--theme-accent)] text-white rounded-xl text-xs font-semibold hover:opacity-90 transition-opacity shadow-xs"
              >
                <Plus size={14} /> New Custom Theme
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {themesList.map(theme => {
                const isSelected = selectedThemeId === theme.id;
                return (
                  <div
                    key={theme.id}
                    onClick={() => onSelectThemeId(theme.id)}
                    className={`group relative flex flex-col h-32 rounded-2xl border-2 p-3.5 cursor-pointer transition-all ${
                      isSelected 
                        ? 'border-[var(--theme-accent)] shadow-xl scale-[1.02]' 
                        : 'border-[var(--theme-border)] hover:border-[var(--theme-accent)]/50 hover:shadow-md'
                    }`}
                    style={{ background: theme.background }}
                  >
                    {/* Simulated Card Overlay */}
                    <div 
                      className="absolute inset-x-3 bottom-3 top-10 rounded-xl border p-2 flex flex-col justify-end backdrop-blur-xs transition-transform group-hover:translate-y-[-2px]"
                      style={{ 
                        backgroundColor: theme.cardBg, 
                        borderColor: theme.borderColor,
                        color: theme.color 
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span 
                          className="font-bold text-xs truncate max-w-[85%]" 
                          style={{ fontFamily: theme.fontFamily }}
                        >
                          {theme.name}
                        </span>
                        {isSelected && (
                          <div className="bg-[var(--theme-accent)] text-white p-1 rounded-full shadow-xs">
                            <Check size={10} strokeWidth={3} />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action buttons (Duplicate / Delete) */}
                    <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <button
                        type="button"
                        onClick={(e) => handleDuplicate(e, theme)}
                        title="Duplicate as Custom Theme"
                        className="p-1.5 bg-black/60 hover:bg-black/80 text-white rounded-lg backdrop-blur-xs transition-colors"
                      >
                        <Copy size={12} />
                      </button>
                      {theme.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, theme.id)}
                          title="Delete Custom Theme"
                          className="p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-lg backdrop-blur-xs transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>

                    {/* Dynamic Tag */}
                    {theme.isDynamic && (
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 text-white px-2 py-0.5 rounded-md text-[10px] font-semibold backdrop-blur-xs">
                        <Wand2 size={10} /> Auto
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Edit Custom Palette Section */}
          {isSelectedCustom && (
            <div className="border-t border-[var(--theme-border)] pt-6 mt-2 flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Settings2 size={20} /> Edit Custom Palette
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Theme Name</label>
                  <input 
                    type="text" 
                    value={selectedTheme.name}
                    onChange={e => handleUpdate('name', e.target.value)}
                    className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Background</label>
                  <input 
                    type="text" 
                    value={selectedTheme.background}
                    onChange={e => handleUpdate('background', e.target.value)}
                    className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                    placeholder="#ffffff or linear-gradient(...)"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Card Background</label>
                  <input 
                    type="text" 
                    value={selectedTheme.cardBg}
                    onChange={e => handleUpdate('cardBg', e.target.value)}
                    className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                    placeholder="rgba(255,255,255,0.5)"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Border Color</label>
                  <input 
                    type="text" 
                    value={selectedTheme.borderColor}
                    onChange={e => handleUpdate('borderColor', e.target.value)}
                    className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                    placeholder="rgba(0,0,0,0.1)"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Text Color</label>
                  <div className="flex gap-2 items-center">
                    <input 
                      type="color" 
                      value={selectedTheme.color.startsWith('#') ? selectedTheme.color.substring(0, 7) : '#000000'}
                      onChange={e => handleUpdate('color', e.target.value)}
                      className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-0"
                    />
                    <input 
                      type="text" 
                      value={selectedTheme.color}
                      onChange={e => handleUpdate('color', e.target.value)}
                      className="flex-1 bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                      placeholder="#000000"
                    />
                  </div>
                </div>

                {/* Typography (Font) using unified FontDropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold opacity-80">Typography (Font)</label>
                  <FontDropdown
                    selectedFontFamily={selectedTheme.fontFamily}
                    onSelectFont={(font: FontItem) => {
                      handleUpdate('fontFamily', font.family);
                      handleUpdate('fontUrl', font.url || '');
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
