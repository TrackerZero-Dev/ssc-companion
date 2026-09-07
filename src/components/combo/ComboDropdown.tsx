import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, X, Slash } from 'lucide-react';
import { useDropdownPosition } from '../../hooks/useDropdownPosition';

export interface ComboDropdownProps {
  key?: React.Key | string | number;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  allowNone?: boolean;
  noneLabel?: string;
  searchPlaceholder?: string;
}

export function ComboDropdown({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select...',
  isOpen,
  onToggle,
  onClose,
  allowNone = false,
  noneLabel = 'None',
  searchPlaceholder = 'Search...'
}: ComboDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const { placement, maxHeight } = useDropdownPosition(containerRef, isOpen, {
    desiredHeight: 280,
    minHeight: 140,
    margin: 8
  });

  // Reset search filter when dropdown opens without forcing auto-focus (prevents virtual keyboard popup on mobile)
  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  // Click outside and escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredOptions = options.filter(opt =>
    opt.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const handleSelect = (selectedVal: string) => {
    onChange(selectedVal);
    onClose();
  };

  const isNoneSelected = !value || value === '';

  return (
    <div 
      className={`flex flex-col gap-1.5 relative ${isOpen ? 'z-40' : 'z-10'}`} 
      ref={containerRef}
    >
      <label className="text-xs font-semibold opacity-80 uppercase tracking-wider select-none flex items-center justify-between">
        <span>{label}</span>
      </label>

      {/* Trigger Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={`w-full p-2.5 rounded-xl bg-[var(--theme-bg)] border transition-all duration-200 flex items-center justify-between text-left text-sm ${
          isOpen
            ? 'border-[var(--theme-accent)] ring-2 ring-[var(--theme-accent)]/20'
            : 'border-[var(--theme-border)] hover:border-[var(--theme-accent)]/70'
        }`}
      >
        <span className={`truncate font-medium ${value ? 'text-[var(--theme-fg)]' : 'text-[var(--theme-muted)] opacity-70'}`}>
          {value || (allowNone ? noneLabel : placeholder)}
        </span>
        <div className="shrink-0 pl-2 text-[var(--theme-muted)]">
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-[var(--theme-accent)]' : 'opacity-70'
            }`}
          />
        </div>
      </button>

      {/* Dropdown Menu - Upward or Downward placement */}
      {isOpen && (
        <div
          style={{ maxHeight: `${maxHeight}px` }}
          className={`absolute left-0 right-0 z-50 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-xl shadow-2xl overflow-hidden flex flex-col transition-all duration-150 ${
            placement === 'top'
              ? 'bottom-[calc(100%+6px)] origin-bottom animate-in fade-in slide-in-from-bottom-2'
              : 'top-[calc(100%+6px)] origin-top animate-in fade-in slide-in-from-top-2'
          }`}
          role="listbox"
        >
          {/* Search Box */}
          {options.length > 5 && (
            <div className="p-2 border-b border-[var(--theme-border)]/40 bg-[var(--theme-bg)]/60 shrink-0">
              <div className="relative flex items-center">
                <Search size={14} className="absolute left-2.5 text-[var(--theme-muted)] pointer-events-none" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  placeholder={searchPlaceholder}
                  className="w-full bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg pl-8 pr-7 py-1.5 text-xs text-[var(--theme-fg)] placeholder:text-[var(--theme-muted)]/70 focus:outline-none focus:border-[var(--theme-accent)] focus:ring-1 focus:ring-[var(--theme-accent)]/30 transition-all"
                  onClick={e => e.stopPropagation()}
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSearchTerm('');
                    }}
                    className="absolute right-2 p-0.5 text-[var(--theme-muted)] hover:text-[var(--theme-fg)] rounded transition-colors"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Options List */}
          <div className="overflow-y-auto p-1 divide-y divide-[var(--theme-border)]/20 flex-1">
            {/* Optional "None" Selection */}
            {allowNone && !searchTerm && (
              <button
                type="button"
                onClick={() => handleSelect('')}
                className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-all ${
                  isNoneSelected
                    ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent)] font-semibold'
                    : 'text-[var(--theme-muted)] hover:bg-[var(--theme-bg)] hover:text-[var(--theme-fg)]'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Slash size={13} className="opacity-60" />
                  {noneLabel}
                </span>
                {isNoneSelected && (
                  <Check size={14} className="text-[var(--theme-accent)] shrink-0" strokeWidth={2.5} />
                )}
              </button>
            )}

            {filteredOptions.length > 0 ? (
              filteredOptions.map(opt => {
                const isSelected = value === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelect(opt)}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-all ${
                      isSelected
                        ? 'bg-[var(--theme-accent)]/15 text-[var(--theme-accent)] font-semibold'
                        : 'text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]'
                    }`}
                  >
                    <span className="truncate pr-2">{opt}</span>
                    {isSelected && (
                      <Check size={14} className="text-[var(--theme-accent)] shrink-0" strokeWidth={2.5} />
                    )}
                  </button>
                );
              })
            ) : (
              <div className="px-3 py-4 text-center text-xs text-[var(--theme-muted)]">
                No matches for &ldquo;{searchTerm}&rdquo;
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
