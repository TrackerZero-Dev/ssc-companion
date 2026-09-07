import React from 'react';
import { Palette, X, Settings2, Check, Copy, Trash2, Plus, Wand2 } from 'lucide-react';
import { CardTheme, PREMIUM_THEMES, GOOGLE_FONTS } from '../../lib/themes';
import { Vibrant } from 'node-vibrant/browser';

export interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedThemeId: string;
  onSelectThemeId: (id: string) => void;
  customThemes: CardTheme[];
  setCustomThemes: (themes: CardTheme[]) => void;
}

export function ThemeModal({
  isOpen,
  onClose,
  selectedThemeId,
  onSelectThemeId,
  customThemes,
  setCustomThemes,
  surferImage,
  surferName,
  boardImage,
  boardName
}: ThemeModalProps) {
  if (!isOpen) return null;

  const allThemes = [...PREMIUM_THEMES, ...customThemes];
  const selectedTheme = allThemes.find(t => t.id === selectedThemeId) || PREMIUM_THEMES[0];
  const isSelectedCustom = selectedTheme.isCustom;

  const handleDuplicate = (e: React.MouseEvent, theme: CardTheme) => {
    e.stopPropagation();
    const newId = 'custom_' + Date.now();
    const newTheme: CardTheme = { 
      ...theme, 
      id: newId, 
      name: theme.name + ' (Copy)', 
      isCustom: true 
    };
    setCustomThemes([...customThemes, newTheme]);
    onSelectThemeId(newId);
  };

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const newCustoms = customThemes.filter(t => t.id !== id);
    setCustomThemes(newCustoms);
    if (selectedThemeId === id) {
      onSelectThemeId('light');
    }
  };

  const handleUpdate = (field: keyof CardTheme, value: string) => {
    if (!isSelectedCustom) return;
    const newCustoms = customThemes.map(t => 
      t.id === selectedThemeId ? { ...t, [field]: value } : t
    );
    setCustomThemes(newCustoms);
  };

  
  const handleExtractTheme = async (imageUrl: string, sourceName: string) => {
    try {
      const proxyUrl = `https://wsrv.nl/?url=${encodeURIComponent(imageUrl)}`;
      const palette = await Vibrant.from(proxyUrl).getPalette();
      
      const newId = 'custom_' + Date.now();
      const newTheme: CardTheme = {
        id: newId,
        name: `Dynamic (${sourceName})`,
        background: `linear-gradient(135deg, ${palette.DarkVibrant?.hex || '#2a2a2a'} 0%, ${palette.DarkMuted?.hex || '#1a1a1a'} 100%)`,
        cardBg: 'rgba(255,255,255,0.08)',
        borderColor: (palette.LightVibrant?.hex || '#ffffff') + '40',
        color: palette.LightMuted?.hex || '#ffffff',
        fontFamily: "'Outfit', sans-serif",
        fontUrl: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap",
        isCustom: true
      };
      
      setCustomThemes([...customThemes, newTheme]);
      onSelectThemeId(newId);
    } catch (err) {
      console.error("Failed to extract theme:", err);
      alert("Could not extract theme from this image.");
    }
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
      isCustom: true
    };
    setCustomThemes([...customThemes, newTheme]);
    onSelectThemeId(newId);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-[var(--theme-card)] border border-[var(--theme-border)] text-[var(--theme-fg)] rounded-3xl p-6 w-full max-w-4xl shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-display font-bold flex items-center gap-2">
            <Palette size={24} /> Theme Gallery
          </h2>
          <div className="flex items-center gap-3">
            
            {surferImage && (
              <button 
                onClick={() => handleExtractTheme(surferImage, surferName || 'Surfer')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--theme-bg)] border border-[var(--theme-accent)]/50 hover:border-[var(--theme-accent)] rounded-xl text-sm font-semibold transition-colors"
                title="Extract Theme from Surfer"
              >
                <Wand2 size={16} /> Auto ({surferName?.split(' ')[0] || 'Surfer'})
              </button>
            )}
            {boardImage && (
              <button 
                onClick={() => handleExtractTheme(boardImage, boardName || 'Board')}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--theme-bg)] border border-[var(--theme-accent)]/50 hover:border-[var(--theme-accent)] rounded-xl text-sm font-semibold transition-colors"
                title="Extract Theme from Board"
              >
                <Wand2 size={16} /> Auto ({boardName?.split(' ')[0] || 'Board'})
              </button>
            )}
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
          {allThemes.map(theme => (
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
                  <div className="bg-[var(--theme-accent)] text-white p-1 rounded-full shadow-lg z-10">
                    <Check size={16} />
                  </div>
                )}
                
                {/* Actions overlay */}
                <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity ${selectedThemeId === theme.id ? 'opacity-0 hover:opacity-100' : ''}`}>
                  <button 
                    onClick={(e) => handleDuplicate(e, theme)}
                    className="p-2 bg-white/20 hover:bg-white/40 text-white rounded-full transition-colors"
                    title="Duplicate Theme"
                  >
                    <Copy size={16} />
                  </button>
                  {theme.isCustom && (
                    <button 
                      onClick={(e) => handleDelete(e, theme.id)}
                      className="p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-full transition-colors"
                      title="Delete Theme"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
              <span className="font-bold text-sm w-full text-left truncate" style={{ color: theme.color }}>
                {theme.name}
              </span>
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
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold opacity-80">Typography (Font)</label>
                <select
                  value={GOOGLE_FONTS.find(f => f.family === selectedTheme.fontFamily)?.name || 'Default (System)'}
                  onChange={e => {
                    const font = GOOGLE_FONTS.find(f => f.name === e.target.value);
                    if (font) {
                      handleUpdate('fontFamily', font.family);
                      if (font.url) {
                        handleUpdate('fontUrl', font.url);
                      } else {
                        handleUpdate('fontUrl', ''); // Clear if default
                      }
                    }
                  }}
                  className="bg-[var(--theme-bg)] border border-[var(--theme-border)] rounded-lg p-2 text-sm focus:outline-none focus:border-[var(--theme-accent)]"
                >
                  {GOOGLE_FONTS.map(font => (
                    <option key={font.name} value={font.name}>{font.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
