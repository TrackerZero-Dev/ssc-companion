import React, { useState, useEffect, useRef } from 'react';
import { Palette, X, Settings2, Check, Copy, Trash2, Plus, Wand2, ChevronDown, Type, Search } from 'lucide-react';
import { CardTheme, PREMIUM_THEMES, GOOGLE_FONTS } from '../../lib/themes';
import { useToast } from '../../contexts/ToastContext';
import { useDropdownPosition } from '../../hooks/useDropdownPosition';

export interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  customThemes: CardTheme[];
  setCustomThemes: React.Dispatch<React.SetStateAction<CardTheme[]>> | ((themes: CardTheme[]) => void);
  allThemes?: CardTheme[];
  surferName?: string;
  boardName?: string;
  surferImage?: string;
  boardImage?: string;
}

export function ThemeModal({
  isOpen,
  onClose,
  selectedThemeId,
  onSelectThemeId,
  customThemes,
  setCustomThemes,
  allThemes,
  surferName,
  boardName
}: ThemeModalProps) {
  const { addToast } = useToast();
  const [isFontDropdownOpen, setIsFontDropdownOpen] = useState(false);
  const [fontSearch, setFontSearch] = useState('');
  const fontDropdownRef = useRef<HTMLDivElement>(null);

  const { placement: fontPlacement, maxHeight: fontMaxHeight } = useDropdownPosition(
    fontDropdownRef,
    isFontDropdownOpen,
    { desiredHeight: 280, minHeight: 140, margin: 10 }
  );

  // Preload all Google Fonts in the document head when the modal is opened
  // so all font previews render in their actual typeface immediately
  useEffect(() => {
    if (!isOpen) return;
    GOOGLE_FONTS.forEach(font => {
      if (font.url) {
        const id = `gfont-link-${font.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
        if (!document.getElementById(id)) {
          const link = document.createElement('link');
          link.id = id;
          link.rel = 'stylesheet';
          link.href = font.url;
          document.head.appendChild(link);
        }
      }
    });
  }, [isOpen]);

  // Handle click outside to close the custom font dropdown
  useEffect(() => {
    if (!isFontDropdownOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (fontDropdownRef.current && !fontDropdownRef.current.contains(event.target as Node)) {
        setIsFontDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsFontDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isFontDropdownOpen]);

  if (!isOpen) return null;

  const themesList = allThemes || [...PREMIUM_THEMES, ...customThemes];
  const selectedTheme = themesList.find(t => t.id === selectedThemeId) || PREMIUM_THEMES[0];
  const isSelectedCustom = selectedTheme.isCustom;

  // Accurately match selected font even with varying quotes or spacing
  const selectedFont = GOOGLE_FONTS.find(f => {
    if (!selectedTheme.fontFamily || selectedTheme.fontFamily === 'inherit') {
      return f.family === 'inherit';
    }
    if (f.family === selectedTheme.fontFamily) return true;
    const normA = f.family.toLowerCase().replace(/['"\s,]/g, '');
    const normB = selectedTheme.fontFamily.toLowerCase().replace(/['"\s,]/g, '');
    return normA === normB || normA.includes(normB) || normB.includes(normA);
  }) || GOOGLE_FONTS[0];

  const handleDuplicate = (e: React.MouseEvent, theme: CardTheme) => {
    e.stopPropagation();
    const newId = 'custom_' + Date.now();
    const newTheme: CardTheme = { 
      ...theme, 
      id: newId, 
      name: theme.name + ' (Saved)', 
      isCustom: true,
      isDynamic: false
    };
    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return [...list, newTheme];
    });
    onSelectThemeId(newId);
    addToast(`Saved snapshot of "${theme.name}" to custom themes!`, 'success');
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return list.filter((t: CardTheme) => t.id !== id);
    });
    if (selectedThemeId === id) {
      onSelectThemeId('light');
    }
  };

  // Supports both single field updates and atomic multi-field updates (e.g. fontFamily + fontUrl together)
  const handleUpdate = (
    fieldOrUpdates: keyof CardTheme | Partial<CardTheme>,
    value?: string
  ) => {
    if (!isSelectedCustom) return;
    const updates: Partial<CardTheme> =
      typeof fieldOrUpdates === 'string'
        ? { [fieldOrUpdates]: value }
        : fieldOrUpdates;

    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return list.map((t: CardTheme) =>
        t.id === selectedThemeId ? { ...t, ...updates } : t
      );
    });
  };

  const handleSelectFont = (fontName: string) => {
    const font = GOOGLE_FONTS.find(f => f.name === fontName);
    if (font) {
      // Atomic update ensures fontFamily and fontUrl update simultaneously without race conditions
      handleUpdate({
        fontFamily: font.family,
        fontUrl: font.url || '',
      });
    }
    setIsFontDropdownOpen(false);
  };

  const handleCreateNew = () => {
    const newId = 'custom_' + Date.now();
    const newTheme: CardTheme = {
      id: newId,
      name: 'New Custom Theme',
      background: '#ffffff',
      cardBg: 'rgba(0,0,0,0.05)',
      borderColor: 'rgba(0,0,0,0.1)',
      color: '#000000',
      fontFamily: 'inherit',
      fontUrl: '',
      isCustom: true
    };
    setCustomThemes((prev: any) => {
      const list = Array.isArray(prev) ? prev : customThemes;
      return [...list, newTheme];
    });
    onSelectThemeId(newId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-fg)] rounded-3xl p-6 w-full max-w-4xl shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center flex-wrap gap-3">
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Palette size={24} /> Theme Gallery
          </h2>
          <div className="flex items-center flex-wrap gap-2.5">
            <button 
              onClick={handleCreateNew}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] rounded-xl text-sm font-semibold transition-colors"
            >
              <Plus size={16} /> New Theme
            </button>

            <button 
              onClick={onClose} 
              className="p-2 hover:bg-[var(--theme-bg)] rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {themesList.map(theme => (
            <div 
              key={theme.id}
              onClick={() => onSelectThemeId(theme.id)}
              className={`relative flex flex-col items-start p-3 rounded-2xl border-2 transition-all cursor-pointer group ${
                selectedThemeId === theme.id 
                  ? 'border-[var(--theme-accent)] shadow-md scale-[1.02]' 
                  : 'border-[var(--theme-border)] hover:border-[var(--theme-accent)]/50'
              }`}
              style={{ background: theme.background }}
            >
              <div 
                className="w-full h-16 rounded-xl mb-3 flex items-center justify-center shadow-inner relative overflow-hidden"
                style={{ background: theme.cardBg, borderColor: theme.borderColor, borderWidth: 1 }}
              >
                {selectedThemeId === theme.id && (
                  <div className="bg-[var(--theme-accent)] text-white p-1.5 rounded-full shadow-lg z-10">
                    <Check size={16} />
                  </div>
                )}
                
                {/* Actions in top-right corner */}
                <div className="absolute top-1.5 right-1.5 flex items-center gap-1 z-20 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => handleDuplicate(e, theme)}
                    className="p-1.5 bg-black/60 hover:bg-black/85 text-white rounded-lg backdrop-blur-sm transition-all hover:scale-110 active:scale-95 shadow-sm"
                    title={theme.isDynamic ? "Save Snapshot as Custom Theme" : "Duplicate Theme"}
                  >
                    <Copy size={13} />
                  </button>
                  {theme.isCustom && (
                    <button 
                      onClick={(e) => handleDelete(e, theme.id)}
                      className="p-1.5 bg-red-500/80 hover:bg-red-600 text-white rounded-lg backdrop-blur-sm transition-all hover:scale-110 active:scale-95 shadow-sm"
                      title="Delete Theme"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="w-full flex items-center justify-between gap-1">
                <span className="font-bold text-sm truncate" style={{ color: theme.color }}>
                  {theme.name}
                </span>
                {theme.isDynamic && (
                  <span className="shrink-0 flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-black/40 text-white backdrop-blur-md">
                    <Wand2 size={10} /> Auto
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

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
              <div className="flex flex-col gap-2 relative" ref={fontDropdownRef}>
                <label className="text-sm font-semibold opacity-80 flex items-center justify-between">
                  <span>Typography (Font)</span>
                  <span className="text-xs text-[var(--theme-muted)] font-normal">{GOOGLE_FONTS.length} fonts</span>
                </label>
                
                <button
                  type="button"
                  onClick={() => setIsFontDropdownOpen(prev => !prev)}
                  aria-expanded={isFontDropdownOpen}
                  className="w-full flex items-center justify-between bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] rounded-lg px-3 py-2 text-sm text-left transition-all focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]/20"
                >
                  <div className="flex items-center gap-2.5 min-w-0 pr-2">
                    <Type size={16} className="text-[var(--theme-accent)] shrink-0 opacity-80" />
                    <span 
                      className="font-medium text-base truncate" 
                      style={{ fontFamily: selectedFont.family }}
                    >
                      {selectedFont.name}
                    </span>
                    {selectedFont.family !== 'inherit' && (
                      <span 
                        className="hidden sm:inline-block text-xs opacity-50 font-normal truncate"
                        style={{ fontFamily: selectedFont.family }}
                      >
                        (Aa Bb 123)
                      </span>
                    )}
                  </div>
                  <ChevronDown 
                    size={16} 
                    className={`shrink-0 text-[var(--theme-muted)] transition-transform duration-200 ${isFontDropdownOpen ? 'rotate-180 text-[var(--theme-accent)]' : ''}`} 
                  />
                </button>

                {isFontDropdownOpen && (
                  <div 
                    style={{ maxHeight: `${fontMaxHeight}px` }}
                    className={`absolute left-0 right-0 z-50 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl shadow-2xl overflow-hidden flex flex-col transition-all duration-150 ${
                      fontPlacement === 'top'
                        ? 'bottom-[calc(100%+6px)] origin-bottom animate-in fade-in slide-in-from-bottom-2'
                        : 'top-[calc(100%+6px)] origin-top animate-in fade-in slide-in-from-top-2'
                    }`}
                  >
                    <div className="p-2 border-b border-[var(--theme-border)]/40 bg-[var(--theme-bg)]/60 shrink-0">
                      <div className="relative flex items-center">
                        <Search size={14} className="absolute left-2.5 text-[var(--theme-muted)] pointer-events-none" />
                        <input
                          type="text"
                          value={fontSearch}
                          onChange={e => setFontSearch(e.target.value)}
                          placeholder="Search fonts..."
                          className="w-full bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[var(--theme-fg)] placeholder:text-[var(--theme-muted)]/70 focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)]/30 transition-all"
                          onClick={e => e.stopPropagation()}
                        />
                      </div>
                    </div>

                    <div className="overflow-y-auto divide-y divide-[var(--theme-border)]/30 p-1 flex-1">
                      {GOOGLE_FONTS.filter(f => f.name.toLowerCase().includes(fontSearch.trim().toLowerCase())).map(font => {
                        const isCurrent = font.name === selectedFont.name;
                        return (
                          <button
                            key={font.name}
                            type="button"
                            onClick={() => {
                              handleSelectFont(font.name);
                              setFontSearch('');
                            }}
                            className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-all group ${
                              isCurrent 
                                ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent)] font-semibold' 
                                : 'hover:bg-[var(--theme-bg)] text-[var(--theme-fg)]'
                            }`}
                          >
                            <div className="flex flex-col min-w-0 pr-3">
                              <span 
                                className="text-base tracking-wide truncate" 
                                style={{ fontFamily: font.family }}
                              >
                                {font.name}
                              </span>
                              <span 
                                className="text-xs opacity-60 truncate mt-0.5" 
                                style={{ fontFamily: font.family }}
                              >
                                {font.family === 'inherit' 
                                  ? 'Default system sans-serif' 
                                  : 'The quick brown fox jumps 123'}
                              </span>
                            </div>
                            {isCurrent && (
                              <div className="p-1 bg-[var(--theme-accent)] text-white rounded-full shrink-0 shadow-sm">
                                <Check size={12} strokeWidth={3} />
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
