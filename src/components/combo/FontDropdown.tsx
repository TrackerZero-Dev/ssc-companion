import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Type, Search, ChevronDown, Check, Download, Trash2, Loader2, X, RefreshCw } from 'lucide-react';
import { useToast } from '../../contexts/ToastContext';
import { useDropdownPosition } from '../../hooks/useDropdownPosition';
import { 
  FontItem, 
  GOOGLE_FONTS, 
  getSavedCustomFonts, 
  deleteCustomFont, 
  loadGoogleFontDynamically, 
  injectFontStylesheet,
  preloadAllCuratedFonts
} from '../../lib/fonts';

export interface FontDropdownProps {
  selectedFontName?: string;
  selectedFontFamily?: string;
  onSelectFont: (font: FontItem) => void;
  onResetFont?: () => void;
  isOpen?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
  label?: string;
  className?: string;
  buttonClassName?: string;
}

type CategoryTab = 'All' | 'Display' | 'Gaming' | 'Sans' | 'Serif' | 'Handwriting' | 'Custom';

export function FontDropdown({
  selectedFontName,
  selectedFontFamily,
  onSelectFont,
  onResetFont,
  isOpen: controlledIsOpen,
  onToggle: controlledOnToggle,
  onClose: controlledOnClose,
  label,
  className = '',
  buttonClassName = '',
}: FontDropdownProps) {
  const { addToast } = useToast();
  const containerRef = useRef<HTMLDivElement>(null);

  // Internal state if not controlled
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = controlledIsOpen !== undefined ? controlledIsOpen : internalIsOpen;
  const handleToggle = controlledOnToggle || (() => setInternalIsOpen(prev => !prev));
  const handleClose = controlledOnClose || (() => setInternalIsOpen(false));

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('All');
  const [customFonts, setCustomFonts] = useState<FontItem[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);

  // Preload curated and custom fonts
  useEffect(() => {
    preloadAllCuratedFonts();
    const saved = getSavedCustomFonts();
    setCustomFonts(saved);
    saved.forEach(f => {
      if (f.url) injectFontStylesheet(f.url);
    });
  }, [isOpen]);

  const allAvailableFonts = useMemo(() => {
    const seen = new Set<string>();
    const result: FontItem[] = [];

    // First include curated / built-in fonts
    for (const font of GOOGLE_FONTS) {
      const lower = font.name.toLowerCase().trim();
      if (!seen.has(lower)) {
        seen.add(lower);
        result.push(font);
      }
    }

    // Then include custom user-downloaded fonts if not already present
    for (const font of customFonts) {
      const lower = font.name.toLowerCase().trim();
      if (!seen.has(lower)) {
        seen.add(lower);
        result.push(font);
      }
    }

    return result;
  }, [customFonts]);

  // Pre-load custom font stylesheets when dropdown opens
  useEffect(() => {
    if (!isOpen) return;
    preloadAllCuratedFonts();
    customFonts.forEach(font => {
      if (font.url) {
        injectFontStylesheet(font.url);
      }
    });
  }, [isOpen, customFonts]);

  // Dynamic dropdown positioning
  const { placement, maxHeight } = useDropdownPosition(containerRef, isOpen, {
    desiredHeight: 360,
    minHeight: 180,
    margin: 8,
  });

  // Handle outside click & Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  // Filter fonts
  const filteredFonts = useMemo(() => {
    let list = allAvailableFonts;

    if (activeCategory === 'Custom') {
      list = list.filter(f => f.isCustom || f.category === 'Custom');
    } else if (activeCategory !== 'All') {
      list = list.filter(f => f.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(f => 
        f.name.toLowerCase().includes(q) || 
        (f.category && f.category.toLowerCase().includes(q))
      );
    }

    return list;
  }, [allAvailableFonts, activeCategory, searchQuery]);

  // Check if current search exact matches an existing font
  const exactMatch = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const q = searchQuery.toLowerCase().trim();
    return allAvailableFonts.find(f => f.name.toLowerCase() === q);
  }, [searchQuery, allAvailableFonts]);

  // Determine active font display name
  const activeDisplayName = useMemo(() => {
    if (selectedFontName) return selectedFontName;
    if (selectedFontFamily) {
      const clean = selectedFontFamily.split(',')[0].replace(/['"]/g, '').trim();
      return clean || 'Default';
    }
    return 'Default';
  }, [selectedFontName, selectedFontFamily]);

  // Download custom font handler
  const handleDownloadFont = async (nameOrUrl: string) => {
    const target = nameOrUrl.trim();
    if (!target) return;

    setIsDownloading(true);
    try {
      const res = await loadGoogleFontDynamically(target);
      if (res.success && res.font) {
        setCustomFonts(getSavedCustomFonts());
        onSelectFont(res.font);
        addToast({
          type: 'success',
          title: 'Font Loaded',
          message: `Loaded & applied "${res.font.name}"!`,
        });
        setSearchQuery('');
      } else {
        addToast({
          type: 'error',
          title: 'Font Not Found',
          message: res.error || `Could not find "${target}" on Google Fonts. Check spelling.`,
        });
      }
    } catch (err: any) {
      addToast({
        type: 'error',
        title: 'Error',
        message: err?.message || 'Failed to download font.',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const handleDeleteCustom = (fontName: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteCustomFont(fontName);
    setCustomFonts(getSavedCustomFonts());
    addToast({
      type: 'info',
      title: 'Font Removed',
      message: `Removed custom font "${fontName}".`,
    });
  };

  const categories: CategoryTab[] = ['All', 'Display', 'Gaming', 'Sans', 'Serif', 'Handwriting', 'Custom'];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-fg)] hover:border-[var(--theme-accent)] transition-all text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--theme-accent)]/20 ${buttonClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 truncate">
          <Type size={16} className="text-[var(--theme-accent)] shrink-0" />
          <span className="truncate">
            {label ? `${label}: ` : 'Font: '}
            <strong className="font-semibold" style={{ fontFamily: selectedFontFamily || undefined }}>
              {activeDisplayName}
            </strong>
          </span>
        </div>
        <ChevronDown 
          size={16} 
          className={`shrink-0 text-[var(--theme-muted)] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--theme-accent)]' : ''}`} 
        />
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div
          role="listbox"
          className={`absolute left-0 w-full min-w-[300px] sm:min-w-[340px] z-50 rounded-2xl bg-[var(--theme-card)] border border-[var(--theme-border)] shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150 ${
            placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
          style={{ maxHeight: maxHeight ? `${maxHeight}px` : '360px' }}
        >
          {/* Header & Search Bar with Download Button */}
          <div className="p-2.5 bg-[var(--theme-bg)]/80 border-b border-[var(--theme-border)] flex flex-col gap-2 shrink-0">
            <div className="relative flex items-center gap-1.5">
              <div className="relative flex-1 flex items-center">
                <Search size={14} className="absolute left-3 text-[var(--theme-muted)] pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      e.preventDefault();
                      if (exactMatch) {
                        onSelectFont(exactMatch);
                        handleClose();
                      } else {
                        handleDownloadFont(searchQuery);
                      }
                    }
                  }}
                  placeholder="Search or type Google Font..."
                  className="w-full bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl pl-8 pr-8 py-2 text-xs text-[var(--theme-fg)] placeholder:text-[var(--theme-muted)] focus:outline-none focus:border-[var(--theme-accent)] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 text-[var(--theme-muted)] hover:text-[var(--theme-fg)]"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Download / Load Button */}
              {searchQuery.trim() && (
                <button
                  type="button"
                  disabled={isDownloading}
                  onClick={() => handleDownloadFont(searchQuery)}
                  title={`Download "${searchQuery}" from Google Fonts`}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[var(--theme-accent)] text-white rounded-xl text-xs font-medium hover:opacity-90 active:scale-95 transition-all shrink-0 shadow-xs disabled:opacity-50"
                >
                  {isDownloading ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Download size={13} />
                  )}
                  <span>Get</span>
                </button>
              )}
            </div>

            {/* Quick Category Chips */}
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5">
              {categories.map(cat => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                      isActive
                        ? 'bg-[var(--theme-accent)] text-white'
                        : 'bg-[var(--theme-card)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border border-[var(--theme-border)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Font List */}
          <div className="flex-1 overflow-y-auto divide-y divide-[var(--theme-border)]/50 p-1">
            {filteredFonts.length === 0 ? (
              <div className="p-5 text-center flex flex-col items-center gap-2">
                <p className="text-xs text-[var(--theme-muted)]">
                  No installed font matching &ldquo;<strong className="text-[var(--theme-fg)]">{searchQuery}</strong>&rdquo;
                </p>
                {searchQuery.trim() && (
                  <button
                    type="button"
                    disabled={isDownloading}
                    onClick={() => handleDownloadFont(searchQuery)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--theme-accent)] text-white rounded-xl text-xs font-semibold hover:opacity-90 active:scale-95 transition-all shadow-xs"
                  >
                    {isDownloading ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        <span>Downloading font...</span>
                      </>
                    ) : (
                      <>
                        <Download size={13} />
                        <span>Download &ldquo;{searchQuery}&rdquo; from Google</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : (
              filteredFonts.map((font, idx) => {
                const isSelected = activeDisplayName.toLowerCase() === font.name.toLowerCase() || 
                  (selectedFontFamily && selectedFontFamily.toLowerCase().includes(font.name.toLowerCase()));

                return (
                  <div
                    key={`${font.name}-${font.isCustom ? 'custom' : 'preset'}-${idx}`}
                    onClick={() => {
                      onSelectFont(font);
                      handleClose();
                    }}
                    className={`group flex items-center justify-between px-3 py-2 rounded-xl text-left cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent)] font-semibold'
                        : 'hover:bg-[var(--theme-bg)] text-[var(--theme-fg)]'
                    }`}
                  >
                    <div className="flex flex-col min-w-0 pr-2">
                      <span 
                        className="text-sm sm:text-base truncate leading-snug" 
                        style={{ fontFamily: font.family }}
                      >
                        {font.name}
                      </span>
                      {font.category && (
                        <span className="text-[9px] uppercase tracking-wider text-[var(--theme-muted)]">
                          {font.category}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {font.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCustom(font.name, e)}
                          title="Delete custom font"
                          className="p-1 text-[var(--theme-muted)] hover:text-red-500 rounded opacity-60 group-hover:opacity-100 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                      {isSelected && (
                        <Check size={15} className="text-[var(--theme-accent)]" />
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Reset option if provided */}
          {onResetFont && (
            <div className="p-2 bg-[var(--theme-bg)]/90 border-t border-[var(--theme-border)] flex items-center justify-between shrink-0">
              <span className="text-[11px] text-[var(--theme-muted)] truncate">
                Active: <strong className="text-[var(--theme-fg)]">{activeDisplayName}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetFont();
                  handleClose();
                }}
                className="flex items-center gap-1 text-[11px] text-[var(--theme-accent)] hover:underline font-medium"
              >
                <RefreshCw size={11} /> Reset to Default
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
