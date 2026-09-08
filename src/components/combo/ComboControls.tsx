import React from 'react';
import { Maximize, Download, Palette, AlignCenter } from 'lucide-react';
import { Button } from '../ui';
import { CardTheme } from '../../lib/themes';
import { FontItem } from '../../lib/fonts';
import { FontDropdown } from './FontDropdown';

export interface ComboControlsProps {
  fitToScreen: boolean;
  setFitToScreen: (v: boolean) => void;
  autoAlign: boolean;
  setAutoAlign: (v: boolean) => void;
  currentTheme: CardTheme;
  openThemeModal: () => void;
  selectedFontName?: string;
  selectedFontFamily?: string;
  onSelectFont: (font: FontItem) => void;
  onResetFont?: () => void;
  exportImage: () => void;
  isExporting: boolean;
}

export function ComboControls({
  fitToScreen,
  setFitToScreen,
  autoAlign,
  setAutoAlign,
  currentTheme,
  openThemeModal,
  selectedFontName,
  selectedFontFamily,
  onSelectFont,
  onResetFont,
  exportImage,
  isExporting
}: ComboControlsProps) {
  return (
    <div className="flex flex-col gap-3 p-4 bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-2xl w-full">
      {/* Row 1: Theme Modal Button */}
      <div className="w-full">
        <Button
          variant="outline"
          onClick={openThemeModal}
          className="w-full justify-start px-3.5 py-2.5 border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-fg)] hover:bg-[var(--theme-bg)]/80 text-xs sm:text-sm truncate h-auto"
          title={`Theme: ${currentTheme.name}`}
        >
          <Palette size={16} className="mr-2 text-[var(--theme-accent)] shrink-0" />
          <span className="truncate">Theme: {currentTheme.name}</span>
        </Button>
      </div>

      {/* Row 2: Font Dropdown */}
      <div className="w-full min-w-0">
        <FontDropdown
          selectedFontName={selectedFontName}
          selectedFontFamily={selectedFontFamily || currentTheme.fontFamily}
          onSelectFont={onSelectFont}
          onResetFont={onResetFont}
        />
      </div>
      
      {/* Row 3: Auto Align, Fit to screen & Download */}
      <div className="flex items-center gap-3">
        <Button
          variant={autoAlign ? "primary" : "outline"}
          onClick={() => setAutoAlign(!autoAlign)}
          className={`flex-1 px-3 ${!autoAlign ? 'bg-[var(--theme-bg)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border-[var(--theme-border)]' : ''}`}
          title="Auto Align Content"
        >
          <AlignCenter size={20} />
        </Button>

        <Button
          variant={fitToScreen ? "primary" : "outline"}
          onClick={() => setFitToScreen(!fitToScreen)}
          className={`flex-1 px-3 ${!fitToScreen ? 'bg-[var(--theme-bg)] text-[var(--theme-muted)] hover:text-[var(--theme-fg)] border-[var(--theme-border)]' : ''}`}
          title="Fit to Screen"
        >
          <Maximize size={20} />
        </Button>
        
        <Button 
          onClick={exportImage} 
          disabled={isExporting} 
          className="flex-1 px-3"
          title="Export Image"
        >
          <Download size={20} />
        </Button>
      </div>
    </div>
  );
}
