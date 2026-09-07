import React, { useState, useEffect, useRef, useMemo } from 'react';
import { toPng } from 'html-to-image';
import { ScoreData, CoinData } from '../utils/fandomApi';
import { fetchComboRegistry, fetchEntityPerks, RegistryEntity, ComboRegistry, EntityDetails } from '../utils/comboApi';
import { fetchBase64Image } from '../utils/imageUtils';
import { useToast } from '../contexts/ToastContext';
import { PREMIUM_THEMES, CardTheme } from '../lib/themes';
import { extractColorSet, createComboThemePalette, ExtractedColorSet } from '../utils/themeExtractor';

import { ComboCard } from './combo/ComboCard';
import { ComboControls } from './combo/ComboControls';
import { ComboSelectors } from './combo/ComboSelectors';
import { ComboToggles } from './combo/ComboToggles';
import { ThemeModal } from './combo/ThemeModal';

export function ComboCardGenerator({ scoreData, coinData, initialCombo }: { scoreData: ScoreData[], coinData: CoinData[], initialCombo?: { surfer: string, board: string, crew: [string, string, string] } }) {
  const { addToast } = useToast();

  // Registry state
  const [registry, setRegistry] = useState<ComboRegistry>({ surfers: [], boards: [] });
  const [isRegistryLoaded, setIsRegistryLoaded] = useState(false);

  const availableSurfers = useMemo(() => registry.surfers.map(s => s.name), [registry]);
  const availableBoards = useMemo(() => registry.boards.map(b => b.name), [registry]);

  useEffect(() => {
    fetchComboRegistry().then(reg => {
      setRegistry(reg);
      setIsRegistryLoaded(true);
    });
  }, []);

  // UI States
  const [autoAlign, setAutoAlign] = useState(() => {
    const saved = localStorage.getItem('farming_app_combo_autoAlign');
    if (saved !== null) return saved === 'true';
    return true;
  });
  useEffect(() => localStorage.setItem('farming_app_combo_autoAlign', String(autoAlign)), [autoAlign]);

  const [fitToScreen, setFitToScreen] = useState(() => {
    const saved = localStorage.getItem('farming_app_combo_fitToScreen');
    if (saved !== null) return saved === 'true';
    return true;
  });
  useEffect(() => localStorage.setItem('farming_app_combo_fitToScreen', String(fitToScreen)), [fitToScreen]);
  const [scale, setScale] = useState(1);
  const [cardHeight, setCardHeight] = useState(0);
  const [isExporting, setIsExporting] = useState(false);

  // Theme States
  const [selectedThemeId, setSelectedThemeId] = useState<string>(() => {
    const saved = localStorage.getItem('farming_app_combo_themeId');
    if (saved === 'dynamic-surfer' || saved === 'dynamic-board') return 'dynamic-combo';
    return saved || 'light';
  });
  useEffect(() => localStorage.setItem('farming_app_combo_themeId', selectedThemeId), [selectedThemeId]);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [customThemes, setCustomThemes] = useState<CardTheme[]>(() => {
    const saved = localStorage.getItem('farming_app_combo_customThemes');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => localStorage.setItem('farming_app_combo_customThemes', JSON.stringify(customThemes)), [customThemes]);

  const [surferColors, setSurferColors] = useState<ExtractedColorSet | null>(null);
  const [boardColors, setBoardColors] = useState<ExtractedColorSet | null>(null);

  // Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Combo Selection
  const [selectedSurferName, setSelectedSurferName] = useState<string>(() => {
    if (initialCombo?.surfer) return initialCombo.surfer;
    return localStorage.getItem('farming_app_combo_surfer') || '';
  });
  useEffect(() => localStorage.setItem('farming_app_combo_surfer', selectedSurferName), [selectedSurferName]);
  const [selectedBoardName, setSelectedBoardName] = useState<string>(() => {
    if (initialCombo?.board) return initialCombo.board;
    return localStorage.getItem('farming_app_combo_board') || '';
  });
  useEffect(() => localStorage.setItem('farming_app_combo_board', selectedBoardName), [selectedBoardName]);
  const [selectedCrew, setSelectedCrew] = useState<[string, string, string]>(() => {
    if (initialCombo?.crew) return initialCombo.crew;
    const saved = localStorage.getItem('farming_app_combo_crew');
    return saved ? JSON.parse(saved) : ['', '', ''];
  });
  useEffect(() => localStorage.setItem('farming_app_combo_crew', JSON.stringify(selectedCrew)), [selectedCrew]);
  const [crewImageSrcs, setCrewImageSrcs] = useState<[string, string, string]>(['', '', '']);

  const [showCrew, setShowCrew] = useState(() => {
    const saved = localStorage.getItem('farming_app_combo_showCrew');
    if (saved !== null) return saved === 'true';
    return true;
  });
  useEffect(() => localStorage.setItem('farming_app_combo_showCrew', String(showCrew)), [showCrew]);
  const [showStats, setShowStats] = useState(() => {
    const saved = localStorage.getItem('farming_app_combo_showStats');
    if (saved !== null) return saved === 'true';
    return true;
  });
  useEffect(() => localStorage.setItem('farming_app_combo_showStats', String(showStats)), [showStats]);
  const [showPerks, setShowPerks] = useState(() => {
    const saved = localStorage.getItem('farming_app_combo_showPerks');
    if (saved !== null) return saved === 'true';
    return true;
  });
  useEffect(() => localStorage.setItem('farming_app_combo_showPerks', String(showPerks)), [showPerks]);
    const [isLoadingSurfer, setIsLoadingSurfer] = useState(false);
  const [isLoadingBoard, setIsLoadingBoard] = useState(false);
  const [isLoadingCrew, setIsLoadingCrew] = useState<[boolean, boolean, boolean]>([false, false, false]);

  const prevCrewRef = useRef<[string, string, string]>(['', '', '']);
  const currentSrcsRef = useRef<[string, string, string]>(['', '', '']);
  
  // These objects hold the fetched details (perks, image URLs)
  const [surferDetails, setSurferDetails] = useState<EntityDetails>({ name: '', image: '', perks: [] });
  const [boardDetails, setBoardDetails] = useState<EntityDetails>({ name: '', image: '', perks: [] });

  // Base64 Images for export capability
  const [surferImageSrc, setSurferImageSrc] = useState<string>('');
  const [boardImageSrc, setBoardImageSrc] = useState<string>('');

  // Extract dynamic theme color sets for Surfer and Board
  useEffect(() => {
    const src = surferImageSrc || surferDetails.image;
    if (!src) {
      setSurferColors(null);
      return;
    }
    let active = true;
    extractColorSet(src).then(colors => {
      if (active) setSurferColors(colors);
    });
    return () => { active = false; };
  }, [surferImageSrc, surferDetails.image]);

  useEffect(() => {
    const src = boardImageSrc || boardDetails.image;
    if (!src) {
      setBoardColors(null);
      return;
    }
    let active = true;
    extractColorSet(src).then(colors => {
      if (active) setBoardColors(colors);
    });
    return () => { active = false; };
  }, [boardImageSrc, boardDetails.image]);

  const dynamicThemeName = useMemo(() => {
    const sName = surferDetails.name?.trim().split(' ')[0];
    const bName = boardDetails.name?.trim().split(' ')[0];
    if (sName && bName) {
      return `Dynamic (${sName} + ${bName})`;
    } else if (sName) {
      return `Dynamic (${sName})`;
    } else if (bName) {
      return `Dynamic (${bName})`;
    }
    return 'Dynamic (Combo)';
  }, [surferDetails.name, boardDetails.name]);

  const allThemes = useMemo(() => {
    const comboPalette = createComboThemePalette(surferColors, boardColors);
    return [
      ...PREMIUM_THEMES.map(theme => {
        if (theme.id === 'dynamic-combo') {
          return {
            ...theme,
            ...comboPalette,
            name: dynamicThemeName,
          };
        }
        return theme;
      }),
      ...customThemes,
    ];
  }, [surferColors, boardColors, dynamicThemeName, customThemes]);

  const currentTheme = allThemes.find(t => t.id === selectedThemeId) || PREMIUM_THEMES[0];

  // 1 & 2. Fetch Entity Details and Base64 Images from Wiki when selection changes
  useEffect(() => {
    let active = true;
    if (selectedSurferName && isRegistryLoaded) {
      setIsLoadingSurfer(true);
      const surferReg = registry.surfers.find(s => s.name === selectedSurferName);
      if (surferReg) {
        const imageUrl = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(surferReg.image)}`;
        setSurferDetails(prev => ({ ...prev, name: surferReg.name, image: imageUrl }));
        
        Promise.all([
          fetchEntityPerks(surferReg.name),
          fetchBase64Image(imageUrl)
        ]).then(([perks, base64Image]) => {
          if (active) {
            setSurferDetails({ name: surferReg.name, image: imageUrl, perks });
            setSurferImageSrc(base64Image);
            setIsLoadingSurfer(false);
          }
        }).catch(() => {
          if (active) setIsLoadingSurfer(false);
        });
      } else {
        setIsLoadingSurfer(false);
      }
    }
    return () => { active = false; };
  }, [selectedSurferName, isRegistryLoaded, registry]);

  useEffect(() => {
    let active = true;
    if (selectedBoardName && isRegistryLoaded) {
      setIsLoadingBoard(true);
      const boardReg = registry.boards.find(b => b.name === selectedBoardName);
      if (boardReg) {
        const imageUrl = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(boardReg.image)}`;
        setBoardDetails(prev => ({ ...prev, name: boardReg.name, image: imageUrl }));
        
        Promise.all([
          fetchEntityPerks(boardReg.name),
          fetchBase64Image(imageUrl)
        ]).then(([perks, base64Image]) => {
          if (active) {
            setBoardDetails({ name: boardReg.name, image: imageUrl, perks });
            setBoardImageSrc(base64Image);
            setIsLoadingBoard(false);
          }
        }).catch(() => {
          if (active) setIsLoadingBoard(false);
        });
      } else {
        setIsLoadingBoard(false);
      }
    }
    return () => { active = false; };
  }, [selectedBoardName, isRegistryLoaded, registry]);

  useEffect(() => {
    let active = true;
    const fetchCrewImages = async () => {
      if (!isRegistryLoaded) return;
      const newLoadings = [false, false, false] as [boolean, boolean, boolean];
      let needsFetch = false;
      
      for (let i = 0; i < 3; i++) {
        if (selectedCrew[i] !== prevCrewRef.current[i]) {
          if (selectedCrew[i]) newLoadings[i] = true;
          needsFetch = true;
        }
      }
      
      if (!needsFetch) return;
      
      setIsLoadingCrew(prev => [
        newLoadings[0] || (selectedCrew[0] === prevCrewRef.current[0] && prev[0]),
        newLoadings[1] || (selectedCrew[1] === prevCrewRef.current[1] && prev[1]),
        newLoadings[2] || (selectedCrew[2] === prevCrewRef.current[2] && prev[2])
      ]);

      const promises = [0, 1, 2].map(async (i) => {
        if (selectedCrew[i] !== prevCrewRef.current[i]) {
          const crewName = selectedCrew[i];
          if (crewName && isRegistryLoaded) {
            const reg = registry.surfers.find(s => s.name === crewName);
            if (reg && reg.portrait) {
              const url = `https://subway-surfer-city.fandom.com/wiki/Special:FilePath/${encodeURIComponent(reg.portrait)}`;
              return fetchBase64Image(url);
            }
          }
          return '';
        }
        return currentSrcsRef.current[i];
      });
      
      const results = await Promise.all(promises);
      
      if (active) {
        setCrewImageSrcs(results as [string, string, string]);
        currentSrcsRef.current = results as [string, string, string];
        prevCrewRef.current = [...selectedCrew] as [string, string, string];
        setIsLoadingCrew(prev => [
          newLoadings[0] ? false : prev[0],
          newLoadings[1] ? false : prev[1],
          newLoadings[2] ? false : prev[2]
        ]);
      }
    };
    fetchCrewImages();
    return () => { active = false; };
  }, [selectedCrew, isRegistryLoaded, registry]);

  // 3. Find stats dynamically from our local data with exact combo matching (including crew members)
  const activeComboScore = useMemo(() => {
    if (!selectedSurferName || !selectedBoardName) return { avg_rppm: 0, runs: 0 };

    const normSelCrew = (showCrew ? selectedCrew : [])
      .map(c => c?.trim().toLowerCase())
      .filter((c): c is string => Boolean(c))
      .sort();

    const match = scoreData.find(s => {
      if (
        s.surfer?.trim().toLowerCase() !== selectedSurferName.trim().toLowerCase() ||
        s.board?.trim().toLowerCase() !== selectedBoardName.trim().toLowerCase()
      ) {
        return false;
      }

      const dataCrew = [s.crew1, s.crew2, s.crew3]
        .map(c => c?.trim().toLowerCase())
        .filter((c): c is string => Boolean(c))
        .sort();

      if (dataCrew.length !== normSelCrew.length) return false;
      return dataCrew.every((c, idx) => c === normSelCrew[idx]);
    });

    return match ? { avg_rppm: match.avg_rppm, runs: match.runs } : { avg_rppm: 0, runs: 0 };
  }, [scoreData, selectedSurferName, selectedBoardName, selectedCrew, showCrew]);

  const activeComboCoin = useMemo(() => {
    if (!selectedSurferName || !selectedBoardName) return { avg_cpm: 0, runs: 0 };

    const normSelCrew = (showCrew ? selectedCrew : [])
      .map(c => c?.trim().toLowerCase())
      .filter((c): c is string => Boolean(c))
      .sort();

    const match = coinData.find(s => {
      if (
        s.surfer?.trim().toLowerCase() !== selectedSurferName.trim().toLowerCase() ||
        s.board?.trim().toLowerCase() !== selectedBoardName.trim().toLowerCase()
      ) {
        return false;
      }

      const dataCrew = [s.crew1, s.crew2, s.crew3]
        .map(c => c?.trim().toLowerCase())
        .filter((c): c is string => Boolean(c))
        .sort();

      if (dataCrew.length !== normSelCrew.length) return false;
      return dataCrew.every((c, idx) => c === normSelCrew[idx]);
    });

    return match ? { avg_cpm: match.avg_cpm, runs: match.runs } : { avg_cpm: 0, runs: 0 };
  }, [coinData, selectedSurferName, selectedBoardName, selectedCrew, showCrew]);

  // Layout Observers
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const { width } = entries[0].contentRect;
      const targetWidth = showPerks ? 800 : 450;
      if (fitToScreen) {
        setScale(Math.min(1, width / (targetWidth + 32))); 
      } else {
        setScale(1);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [showPerks, fitToScreen]);

  useEffect(() => {
    if (!cardRef.current) return;
    const observer = new ResizeObserver((entries) => {
      setCardHeight(entries[0].contentRect.height);
    });
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [showPerks, surferDetails, boardDetails]);
  
  const previewContainerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!previewContainerRef.current) return;
    if (!fitToScreen) {
      setScale(1);
      return;
    }
    const observer = new ResizeObserver((entries) => {
      const containerWidth = entries[0].contentRect.width;
      const targetWidth = showPerks ? 800 : 450;
      if (containerWidth < targetWidth + 32) {
        setScale(Math.min(1, containerWidth / (targetWidth + 32)));
      } else {
        setScale(1);
      }
    });
    observer.observe(previewContainerRef.current);
    return () => observer.disconnect();
  }, [showPerks, fitToScreen]);

  // Export Logic
  const exportImage = async () => {
    if (!cardRef.current) return;
    setIsExporting(true);
    
    const originalScale = scale;
    if (fitToScreen) {
      setScale(1);
      await new Promise(resolve => setTimeout(resolve, 150));
    }

    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        quality: 1,
        style: { transform: 'scale(1)', transformOrigin: 'top left' }
      });
      
      const link = document.createElement('a');
      link.download = `${selectedSurferName}_${selectedBoardName}_Combo.png`;
      link.href = dataUrl;
      link.click();
      
      addToast('Image exported successfully!', 'success');
    } catch (err) {
      console.error('Failed to export image', err);
      addToast('Failed to export image. Check console for details.', 'error');
    } finally {
      setIsExporting(false);
      if (fitToScreen) {
        setScale(originalScale);
      }
    }
  };

  return (
    <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full items-start animate-in fade-in duration-500">
      
      {/* Left Column: Controls & Selectors */}
      <div className="flex flex-col gap-6 w-full lg:col-span-1 lg:sticky lg:top-8">
        <ComboSelectors 
          surfers={availableSurfers}
          boards={availableBoards}
          selectedSurfer={selectedSurferName}
          selectedBoard={selectedBoardName}
          selectedCrew={selectedCrew}
          showCrew={showCrew}
          onSurferChange={setSelectedSurferName}
          onBoardChange={setSelectedBoardName}
          onCrewChange={(index, val) => {
            const newCrew = [...selectedCrew] as [string, string, string];
            newCrew[index] = val;
            setSelectedCrew(newCrew);
          }}
        />

        <ComboToggles 
          showCrew={showCrew}
          setShowCrew={setShowCrew}
          showStats={showStats}
          setShowStats={setShowStats}
          showPerks={showPerks}
          setShowPerks={setShowPerks}
        />

        <ComboControls 
          fitToScreen={fitToScreen}
          setFitToScreen={setFitToScreen}
          autoAlign={autoAlign}
          setAutoAlign={setAutoAlign}
          currentTheme={currentTheme}
          openThemeModal={() => setIsThemeModalOpen(true)}
          exportImage={exportImage}
          isExporting={isExporting}
        />
      </div>

      {/* Right Column: Card Preview */}
      <div ref={previewContainerRef} className="w-full lg:col-span-2 overflow-x-auto pb-8">
        <div className={`w-max min-w-full flex ${autoAlign ? 'justify-center' : 'justify-start'} transition-all duration-300`}>
          <div 
            className="transition-all duration-300"
            style={{ 
              height: cardHeight ? cardHeight * scale : 'auto',
              width: (showPerks ? 800 : 450) * scale
            }}
          >
          <ComboCard 
            cardRef={cardRef}
            autoAlign={autoAlign}
            scale={scale}
            theme={currentTheme}
            surfer={surferDetails}
            board={boardDetails}
            crew={selectedCrew}
            crewImageSrcs={crewImageSrcs}
            surferImageSrc={surferImageSrc}
            boardImageSrc={boardImageSrc}
            activeComboScore={activeComboScore}
            activeComboCoin={activeComboCoin}
            showCrew={showCrew}
            showStats={showStats}
            showPerks={showPerks}
            isLoadingSurfer={isLoadingSurfer}
            isLoadingBoard={isLoadingBoard}
            isLoadingCrew={isLoadingCrew}
          />
          </div>
        </div>
      </div>

      <ThemeModal 
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        selectedThemeId={selectedThemeId}
        onSelectThemeId={setSelectedThemeId}
        customThemes={customThemes}
        setCustomThemes={setCustomThemes}
        allThemes={allThemes}
        surferName={surferDetails.name}
        boardName={boardDetails.name}
      />

    </div>
  );
}
