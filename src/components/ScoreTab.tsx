import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Table } from './ui/index';
import { ScoreData } from '../utils/fandomApi';
import { Calculator, Target, Clock, Copy, Code, ListPlus, Wand2, Plus, ArrowRight, Settings2, ExternalLink, Zap, Trash2, Sparkles, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { ExtraPresetsModal, ExtraPreset } from './ExtraPresetsModal';
import { Image as ImageIcon } from 'lucide-react';

export function ScoreTab({ data, loading, error, isDeveloper, onOpenComboCard }: { data: ScoreData[], loading: boolean, error: string | null, isDeveloper: boolean, onOpenComboCard?: (combo: any) => void }) {
  const { t } = useTranslation();

  const [importStr, setImportStr] = useState('');
  const [surfer, setSurfer] = useState('');
  const [board, setBoard] = useState('');
  const [crew1, setCrew1] = useState('');
  const [crew2, setCrew2] = useState('');
  const [crew3, setCrew3] = useState('');
  const [avgRppm, setAvgRppm] = useState<number>(0);
  const [runs, setRuns] = useState<number>(0);
  const [isOutdated, setIsOutdated] = useState<boolean>(false);
  
  const [newSLvl, setNewSLvl] = useState<string>('20');
  const [newBLvl, setNewBLvl] = useState<string>('20');
  const [newStars, setNewStars] = useState<string>('3');
  const [newDur, setNewDur] = useState<string>('');
  const [newGb, setNewGb] = useState<string>('');
  const [newScore, setNewScore] = useState<string>('');

  const [parseError, setParseError] = useState(false);
  const [outputCode, setOutputCode] = useState('');

  const [calcError, setCalcError] = useState('');
  
  const { addToast } = useToast();

  // Viewer states
  const [vSLvl, setVSLvl] = useState<string>('20');
  const [vBLvl, setVBLvl] = useState<string>('20');
  const [vStars, setVStars] = useState<string>('3'); // Secret Stars Collected
  const [vGb, setVGb] = useState<string>('');

  // Extra Multipliers State (transient for current calculation)
  const [extraMultipliers, setExtraMultipliers] = useState<Array<{
    id: string;
    name: string;
    type: 'instant' | 'delayed';
    value: number;
    interval?: number;
    limit?: number;
  }>>([]);

  const [presetsTarget, setPresetsTarget] = useState<'base' | 'codegen'>('base');
  const [isPresetsModalOpen, setIsPresetsModalOpen] = useState(false);

  // Form state for adding custom extra multiplier
  const [isAddingExtra, setIsAddingExtra] = useState(false);
  const [extraName, setExtraName] = useState('');
  const [extraType, setExtraType] = useState<'instant' | 'delayed'>('delayed');
  const [extraValue, setExtraValue] = useState('0.5');
  const [extraInterval, setExtraInterval] = useState('0.5'); // mins
  const [extraLimit, setExtraLimit] = useState('2');

  // Code Generator Extra Multipliers State
  const [codeGenExtraMultipliers, setCodeGenExtraMultipliers] = useState<Array<{
    id: string;
    name: string;
    type: 'instant' | 'delayed';
    value: number;
    interval?: number;
    limit?: number;
  }>>([]);

  const [isCodeGenAddingExtra, setIsCodeGenAddingExtra] = useState(false);
  const [codeGenExtraName, setCodeGenExtraName] = useState('');
  const [codeGenExtraType, setCodeGenExtraType] = useState<'instant' | 'delayed'>('delayed');
  const [codeGenExtraValue, setCodeGenExtraValue] = useState('0.5');
  const [codeGenExtraInterval, setCodeGenExtraInterval] = useState('0.5'); // mins
  const [codeGenExtraLimit, setCodeGenExtraLimit] = useState('2');
  
  const [vDurRppm, setVDurRppm] = useState<string>('');
  const [vScoreRppm, setVScoreRppm] = useState<string>('');
  
  const [vDurExp, setVDurExp] = useState<string>('');
  const [vRppmExp, setVRppmExp] = useState<string>('');
  
  const [vScoreDur, setVScoreDur] = useState<string>('');
  const [vRppmDur, setVRppmDur] = useState<string>('');

  const parseCode = () => {
    setParseError(false);
    const cleanedStr = importStr.replace(/--\[=*\[[\s\S]*?\]=*\]/g, '').replace(/--[^\r\n]*/g, '');
    if (!cleanedStr.trim()) return;
    
    const mSurfer = cleanedStr.match(/surfer\s*=\s*"([^"]+)"/) || cleanedStr.match(/surfer\s*=\s*([^,]+)/);
    const mBoard = cleanedStr.match(/board\s*=\s*"([^"]+)"/) || cleanedStr.match(/board\s*=\s*([^,]+)/);
    const mCrew1 = cleanedStr.match(/crew1\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew1\s*=\s*([^,]+)/);
    const mCrew2 = cleanedStr.match(/crew2\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew2\s*=\s*([^,]+)/);
    const mCrew3 = cleanedStr.match(/crew3\s*=\s*"([^"]+)"/) || cleanedStr.match(/crew3\s*=\s*([^,]+)/);
    const mAvgRppm = cleanedStr.match(/avg_rppm\s*=\s*([\d\.]+)/);
    const mRuns = cleanedStr.match(/runs\s*=\s*([\d\.]+)/);
    const mOutdated = cleanedStr.match(/outdated\s*=\s*(true|1|"true")/i);

    if (mSurfer || mBoard || mAvgRppm || mRuns) {
      if (mSurfer) setSurfer(mSurfer[1].trim());
      if (mBoard) setBoard(mBoard[1].trim());
      if (mCrew1) setCrew1(mCrew1[1].trim()); else setCrew1('');
      if (mCrew2) setCrew2(mCrew2[1].trim()); else setCrew2('');
      if (mCrew3) setCrew3(mCrew3[1].trim()); else setCrew3('');
      if (mAvgRppm) setAvgRppm(parseInt(mAvgRppm[1], 10));
      if (mRuns) setRuns(parseInt(mRuns[1], 10));
      setIsOutdated(!!mOutdated);
      addToast("Code parsed successfully!", 'success');
    } else {
      setParseError(true);
    }
  };

  const getEffExtraMultipliers = (items: typeof extraMultipliers, dur: number) => {
    let total = 0;
    for (const item of items) {
      if (item.type === 'instant') {
        total += item.value || 0;
      } else if (item.type === 'delayed') {
        const interval = item.interval || 0.5;
        const limit = item.limit || 1;
        const val = item.value || 0;
        if (dur > 0 && interval > 0) {
          for (let k = 1; k <= limit; k++) {
            const startTime = k * interval;
            if (dur > startTime) {
              total += ((dur - startTime) / dur) * val;
            }
          }
        }
      }
    }
    return total;
  };

  const handleApplyPreset = (preset: ExtraPreset) => {
    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      name: preset.name,
      type: preset.type,
      value: preset.value,
      interval: preset.interval,
      limit: preset.limit,
    };
    if (presetsTarget === 'codegen') {
      setCodeGenExtraMultipliers(prev => [...prev, newItem]);
      addToast(`Applied preset to Code Generator: ${preset.name}`, 'info');
    } else {
      setExtraMultipliers(prev => [...prev, newItem]);
      addToast(`Applied preset: ${preset.name}`, 'info');
    }
  };

  const handleAddCustomExtra = () => {
    const val = parseFloat(extraValue) || 0;
    if (val <= 0) {
      addToast("Please enter a valid multiplier value.", 'error');
      return;
    }

    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      name: extraName.trim() || (extraType === 'instant' ? `Instant +${val}` : `Step +${val} per ${extraInterval}m`),
      type: extraType,
      value: val,
      interval: extraType === 'delayed' ? (parseFloat(extraInterval) || 0.5) : undefined,
      limit: extraType === 'delayed' ? (parseInt(extraLimit, 10) || 1) : undefined,
    };

    setExtraMultipliers(prev => [...prev, newItem]);
    setIsAddingExtra(false);
    setExtraName('');
    setExtraValue('0.5');
    setExtraInterval('0.5');
    setExtraLimit('2');
    addToast("Extra Multiplier added!", 'success');
  };

  const removeExtraMultiplier = (id: string) => {
    setExtraMultipliers(prev => prev.filter(item => item.id !== id));
  };

  const handleAddCodeGenCustomExtra = () => {
    const val = parseFloat(codeGenExtraValue) || 0;
    if (val <= 0) {
      addToast("Please enter a valid multiplier value.", 'error');
      return;
    }

    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      name: codeGenExtraName.trim() || (codeGenExtraType === 'instant' ? `Instant +${val}` : `Step +${val} per ${codeGenExtraInterval}m`),
      type: codeGenExtraType,
      value: val,
      interval: codeGenExtraType === 'delayed' ? (parseFloat(codeGenExtraInterval) || 0.5) : undefined,
      limit: codeGenExtraType === 'delayed' ? (parseInt(codeGenExtraLimit, 10) || 1) : undefined,
    };

    setCodeGenExtraMultipliers(prev => [...prev, newItem]);
    setIsCodeGenAddingExtra(false);
    setCodeGenExtraName('');
    setCodeGenExtraValue('0.5');
    setCodeGenExtraInterval('0.5');
    setCodeGenExtraLimit('2');
    addToast("Extra Multiplier added to Code Generator!", 'success');
  };

  const removeCodeGenExtraMultiplier = (id: string) => {
    setCodeGenExtraMultipliers(prev => prev.filter(item => item.id !== id));
  };

  const addNewRun = () => {
    setCalcError('');
    const sLvl = parseInt(newSLvl) || 1;
    const bLvl = parseInt(newBLvl) || 1;
    const stars = parseInt(newStars) || 0;
    const dur = parseFloat(newDur) || 0;
    const gb = parseFloat(newGb) || 0;
    const score = parseFloat(newScore) || 0;

    if (dur <= 0 || score <= 0) {
      setCalcError("Enter valid duration and score.");
      return;
    }

    const m_surfer = (sLvl >= 20) ? 11 : (1 + (sLvl - 1) * 0.5);
    const m_board = 1 + (Math.floor(bLvl / 2) * 0.2);
    
    let eff_stars = 0;
    for(let i = 1; i <= stars; i++) {
      let star_time = i * 1.5;
      if(dur > star_time) eff_stars += (dur - star_time);
    }
    eff_stars = eff_stars / dur;

    const eff_extra_m = getEffExtraMultipliers(codeGenExtraMultipliers, dur);

    let eff_speed = 0.5;
    if (dur <= 5) {
      let full = Math.floor(dur);
      let part = dur - full;
      let sum = 0;
      for(let i = 1; i <= full; i++) sum += (0.5 + (i - 1) * 0.1);
      if(part > 0) sum += part * (0.5 + full * 0.1);
      eff_speed = sum / dur;
    } else {
      eff_speed = (3.5 + (dur - 5)) / dur;
    }

    const total_m = m_surfer + m_board + eff_stars + eff_extra_m;
    const global_m = 1 + (gb / 100);
    const run_rppm = Math.floor(score / (total_m * global_m * dur * eff_speed));

    const curRuns = runs || 0;
    const curAvgRppm = avgRppm || 0;
    
    setAvgRppm(Math.floor(((curAvgRppm * curRuns) + run_rppm) / (curRuns + 1)));
    setRuns(curRuns + 1);

    addToast(`Run RPPM calculated: ${run_rppm.toLocaleString('en-US')}. Averages updated!`, 'success');
  };

  useEffect(() => {
    const outdatedPart = isOutdated ? ', outdated = true' : '';
    const crew1Part = crew1 ? `, crew1 = "${crew1}"` : '';
    const crew2Part = crew2 ? `, crew2 = "${crew2}"` : '';
    const crew3Part = crew3 ? `, crew3 = "${crew3}"` : '';
    setOutputCode(`{ surfer = "${surfer}", board = "${board}"${crew1Part}${crew2Part}${crew3Part}, avg_rppm = ${avgRppm}, runs = ${runs}${outdatedPart} },`);
  }, [surfer, board, crew1, crew2, crew3, avgRppm, runs, isOutdated]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputCode).then(() => {
      addToast("Copied to clipboard!", 'success');
    }).catch(() => {
      addToast("Failed to copy.", 'error');
    });
  };

  const headers = [
    t('table.surfer'), 
    t('table.board'), 
    t('table.crew', 'Crew'), 
    t('table.avg_rppm'), 
    t('table.runs'),
    t('table.combo_card', 'Combo Card')
  ];
  const rows = data.map(d => {
    const crewMembers = [d.crew1, d.crew2, d.crew3].filter(Boolean);
    const crewNode = crewMembers.length > 0 ? (
      <span>
        {crewMembers.map((crew, idx) => (
          <React.Fragment key={idx}>
            <a href={`https://subway-surfer-city.fandom.com/wiki/${encodeURIComponent(String(crew).trim().replace(/\s+/g, '_'))}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--theme-accent)] hover:underline transition-colors cursor-pointer" onClick={(e) => e.stopPropagation()}>{crew}</a>{idx < crewMembers.length - 1 && ', '}
          </React.Fragment>
        ))}
      </span>
    ) : '-';
    
    return [
      d.surfer,
      d.board,
      { sortValue: crewMembers.join(', '), content: crewNode },
      <div className="inline-flex items-center gap-1.5" key={`rppm-${d.surfer}-${d.board}`}>
        <span className="font-mono text-[var(--theme-accent)]">{d.avg_rppm.toLocaleString('en-US')}</span>
        {d.outdated && (
          <div className="relative group/tooltip inline-flex items-center" onClick={(e) => e.stopPropagation()}>
            <AlertTriangle size={15} strokeWidth={2.5} className="text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 transition-colors cursor-help" />
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-50 ring-1 ring-black/10 dark:ring-white/10 text-xs font-semibold shadow-xl opacity-0 pointer-events-none group-hover/tooltip:opacity-100 transition-all scale-95 group-hover/tooltip:scale-100 z-50 origin-bottom">
              Combo stats are outdated
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-gray-100 dark:border-t-gray-900"></div>
            </div>
          </div>
        )}
      </div>,
      d.runs,
      {
        sortValue: d.surfer,
        content: (
          <div className="flex items-center justify-center">
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                onOpenComboCard && onOpenComboCard({ surfer: d.surfer, board: d.board, crew: [d.crew1 || '', d.crew2 || '', d.crew3 || ''] }); 
              }} 
              className="p-1.5 rounded-lg bg-[var(--theme-accent)]/10 hover:bg-[var(--theme-accent)]/20 text-[var(--theme-accent)] transition-colors flex items-center justify-center" 
              title="Open in Combo Card"
            >
              <ImageIcon size={16} />
            </button>
          </div>
        )
      }
    ];
  });

  const getEffSpeed = (dur: number) => {
    if (dur <= 5) {
      let full = Math.floor(dur);
      let part = dur - full;
      let sum = 0;
      for(let i = 1; i <= full; i++) sum += (0.5 + (i - 1) * 0.1);
      if(part > 0) sum += part * (0.5 + full * 0.1);
      return sum / dur;
    } else {
      return (3.5 + (dur - 5)) / dur;
    }
  };

  const getEffStars = (stars: number, dur: number) => {
    let eff_stars = 0;
    for(let i = 1; i <= stars; i++) {
      let star_time = i * 1.5;
      if(dur > star_time) eff_stars += (dur - star_time);
    }
    return dur > 0 ? eff_stars / dur : 0;
  };

  const getBaseMultiplier = (sLvl: number, bLvl: number) => {
    const m_surfer = (sLvl >= 20) ? 11 : (1 + (sLvl - 1) * 0.5);
    const m_board = 1 + (Math.floor(bLvl / 2) * 0.2);
    return m_surfer + m_board;
  };

  const calcViewerRppm = () => {
    const sLvl = parseInt(vSLvl) || 1;
    const bLvl = parseInt(vBLvl) || 1;
    const stars = parseInt(vStars) || 0;
    const dur = parseFloat(vDurRppm) || 0;
    const gb = parseFloat(vGb) || 0;
    const score = parseFloat(vScoreRppm) || 0;

    if (dur > 0 && score > 0) {
      const base_m = getBaseMultiplier(sLvl, bLvl);
      const eff_extra_m = getEffExtraMultipliers(extraMultipliers, dur);
      const total_m = base_m + getEffStars(stars, dur) + eff_extra_m;
      const global_m = 1 + (gb / 100);
      const eff_speed = getEffSpeed(dur);
      return Math.floor(score / (total_m * global_m * dur * eff_speed));
    }
    return null;
  };

  const calcViewerExpectedScore = () => {
    const sLvl = parseInt(vSLvl) || 1;
    const bLvl = parseInt(vBLvl) || 1;
    const stars = parseInt(vStars) || 0;
    const dur = parseFloat(vDurExp) || 0;
    const gb = parseFloat(vGb) || 0;
    const rppm = parseFloat(vRppmExp) || 0;

    if (dur > 0 && rppm > 0) {
      const base_m = getBaseMultiplier(sLvl, bLvl);
      const eff_extra_m = getEffExtraMultipliers(extraMultipliers, dur);
      const total_m = base_m + getEffStars(stars, dur) + eff_extra_m;
      const global_m = 1 + (gb / 100);
      const eff_speed = getEffSpeed(dur);
      return Math.floor(rppm * total_m * global_m * dur * eff_speed);
    }
    return null;
  };
  
  const calcViewerExpectedDur = () => {
    const sLvl = parseInt(vSLvl) || 1;
    const bLvl = parseInt(vBLvl) || 1;
    const stars = parseInt(vStars) || 0;
    const score = parseFloat(vScoreDur) || 0;
    const gb = parseFloat(vGb) || 0;
    const rppm = parseFloat(vRppmDur) || 0;

    if (score > 0 && rppm > 0) {
      const base_m = getBaseMultiplier(sLvl, bLvl);
      const global_m = 1 + (gb / 100);
      
      let dur = 10; // initial guess
      for (let i = 0; i < 20; i++) {
        let eff_stars = getEffStars(stars, dur);
        let eff_extra_m = getEffExtraMultipliers(extraMultipliers, dur);
        let eff_speed = getEffSpeed(dur);
        let total_m = base_m + eff_stars + eff_extra_m;
        dur = score / (rppm * total_m * global_m * eff_speed);
      }
      return dur > 0 ? dur.toFixed(1) : null;
    }
    return null;
  };

  const vRppm = calcViewerRppm();
  const vExpScore = calcViewerExpectedScore();
  const vExpDur = calcViewerExpectedDur();

  return (
    <div className="space-y-6">

      {/* Viewer Calculators */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Base stats shared across calculators */}
        <Card className="md:col-span-3 border-[var(--theme-accent)] shadow-[0_0_15px_rgba(var(--theme-accent-rgb),0.05)]">
          <CardHeader className="bg-[var(--theme-bg)]/50 pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Settings2 size={18} className="text-[var(--theme-accent)]" />
                Base Stats & Perks
              </span>
              <span className="text-xs font-normal text-[var(--theme-muted)] bg-[var(--theme-bg)] px-2.5 py-1 rounded-full border border-[var(--theme-border)]">
                Applied to all calculators
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Input label={t('viewer.calc.score.surfer_lvl')} type="number" min={1} max={20} value={vSLvl} onChange={setVSLvl} />
              <Input label={t('viewer.calc.score.board_lvl')} type="number" min={1} max={20} value={vBLvl} onChange={setVBLvl} />
              <Input label="Secret Stars Collected" type="number" min={0} value={vStars} onChange={setVStars} />
              <Input label={t('viewer.calc.score.global_bonus')} type="number" min={0} value={vGb} onChange={setVGb} />
            </div>

            {/* Extra Multipliers Section */}
            <div className="border-t border-[var(--theme-border)]/60 pt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-[var(--theme-accent)]" />
                  <h4 className="font-display font-semibold text-sm">Extra Multipliers & Perks</h4>
                  {extraMultipliers.length > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] font-medium">
                      {extraMultipliers.length} active
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 items-center">
                  <button
                    onClick={() => {
                      setPresetsTarget('base');
                      setIsPresetsModalOpen(true);
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] transition-colors flex items-center gap-1.5 font-medium"
                    title="Manage & apply saved multiplier presets"
                  >
                    <Sparkles size={13} className="text-amber-500" />
                    Presets Library
                  </button>
                  <button
                    onClick={() => setIsAddingExtra(!isAddingExtra)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] border border-[var(--theme-accent)]/30 hover:bg-[var(--theme-accent)]/20 transition-colors flex items-center gap-1 font-medium"
                  >
                    <Plus size={13} />
                    Custom Extra
                  </button>
                </div>
              </div>

              {/* Add Custom Extra Form */}
              <AnimatePresence>
                {isAddingExtra && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-[var(--theme-bg)]/80 border border-[var(--theme-border)] rounded-xl space-y-3 overflow-hidden"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--theme-muted)]">
                      <span>Add Extra Multiplier Entry</span>
                      <button onClick={() => setIsAddingExtra(false)} className="hover:text-[var(--theme-fg)]">Cancel</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Name / Label</label>
                        <input
                          type="text"
                          placeholder="e.g. District Perk"
                          value={extraName}
                          onChange={(e) => setExtraName(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Timing Mode</label>
                        <select
                          value={extraType}
                          onChange={(e) => setExtraType(e.target.value as 'instant' | 'delayed')}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        >
                          <option value="instant">Instant (Active from start)</option>
                          <option value="delayed">Step / Delayed (+x per y time)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Multiplier Value</label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          placeholder="e.g. 0.5"
                          value={extraValue}
                          onChange={(e) => setExtraValue(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        />
                      </div>

                      {extraType === 'delayed' ? (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Interval (Mins)</label>
                            <input
                              type="number"
                              step="0.1"
                              min="0.1"
                              placeholder="0.5"
                              value={extraInterval}
                              onChange={(e) => setExtraInterval(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Max Count</label>
                            <input
                              type="number"
                              min="1"
                              placeholder="2"
                              value={extraLimit}
                              onChange={(e) => setExtraLimit(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-end">
                          <Button onClick={handleAddCustomExtra} className="w-full py-1.5 text-xs h-[32px]">
                            Save Multiplier
                          </Button>
                        </div>
                      )}
                    </div>

                    {extraType === 'delayed' && (
                      <div className="flex justify-end pt-1">
                        <Button onClick={handleAddCustomExtra} className="py-1.5 text-xs h-[32px] px-6">
                          Save Step Multiplier
                        </Button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Extra Multipliers List */}
              {extraMultipliers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {extraMultipliers.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)]/80 flex items-center justify-between text-xs gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1.5 rounded-lg bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] shrink-0">
                          {item.type === 'instant' ? <Zap size={14} /> : <Layers size={14} />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{item.name}</p>
                          <p className="text-[var(--theme-muted)] text-[11px]">
                            {item.type === 'instant'
                              ? `+${item.value} Instant Multiplier`
                              : `+${item.value} every ${item.interval}m (Max ${item.limit}x)`}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => removeExtraMultiplier(item.id)}
                        className="p-1.5 text-[var(--theme-muted)] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
                        title="Remove multiplier"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--theme-muted)] italic">
                  No extra multipliers active. Click "Custom Extra" to add instant or delayed multipliers.
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.score.dur_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.score.score')} type="number" min={0} value={vScoreDur} onChange={setVScoreDur} />
            <Input label={t('viewer.calc.score.rppm')} type="number" min={0} value={vRppmDur} onChange={setVRppmDur} />
            {vExpDur !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-emerald-bg)] text-[var(--theme-emerald-text)] rounded-xl border border-[var(--theme-emerald-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.score.result_dur')}</span>
                <span className="font-display font-bold text-xl">{parseFloat(vExpDur).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mins</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Target size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.score.exp_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.score.duration')} type="number" min={0} value={vDurExp} onChange={setVDurExp} />
            <Input label={t('viewer.calc.score.rppm')} type="number" min={0} value={vRppmExp} onChange={setVRppmExp} />
            {vExpScore !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-blue-bg)] text-[var(--theme-blue-text)] rounded-xl border border-[var(--theme-blue-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.score.result_exp')}</span>
                <span className="font-display font-bold text-xl">{vExpScore.toLocaleString('en-US')}</span>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Calculator size={18} className="text-[var(--theme-accent)]" />
              {t('viewer.calc.score.rppm_title')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label={t('viewer.calc.score.duration')} type="number" min={0} value={vDurRppm} onChange={setVDurRppm} />
            <Input label={t('viewer.calc.score.score')} type="number" min={0} value={vScoreRppm} onChange={setVScoreRppm} />
            {vRppm !== null && (
              <div className="mt-4 p-4 bg-[var(--theme-purple-bg)] text-[var(--theme-purple-text)] rounded-xl border border-[var(--theme-purple-border)] font-medium flex items-center justify-between">
                <span>{t('viewer.calc.score.result_rppm')}</span>
                <span className="font-display font-bold text-xl">{vRppm.toLocaleString('en-US')}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {isDeveloper && (
      <Card className="border-[var(--theme-accent)] shadow-[0_0_15px_rgba(var(--theme-accent-rgb),0.1)]">
        <CardHeader className="bg-[var(--theme-accent)]/5 flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Wand2 size={20} className="text-[var(--theme-accent)]" />
            {t('calc.score.title')}
          </CardTitle>
          <a 
            href="https://subway-surfer-city.fandom.com/wiki/Module:ScoreFarmingData" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center p-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:bg-[var(--theme-border)]/50 transition-colors text-[var(--theme-fg)]" 
            title="View Module:ScoreFarmingData on Fandom"
          >
            <ExternalLink size={16} />
          </a>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3 p-5 bg-[var(--theme-bg)]/50 border border-[var(--theme-border)] rounded-xl">
            <h3 className="font-display font-semibold flex items-center gap-2">
              <Code size={16} />
              {t('calc.score.import')}
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 w-full">
                <Input 
                  value={importStr} 
                  onChange={setImportStr} 
                  placeholder='{ surfer = "Prince K", board = "Cobweb", avg_rppm = 5792, runs = 1 },' 
                />
              </div>
              <Button onClick={parseCode} className="w-full sm:w-auto">
                <ArrowRight size={16} className="mr-2" />
                {t('calc.score.parse')}
              </Button>
            </div>
            {parseError && <p className="text-red-500 text-sm mt-2">Could not parse properly. Check format.</p>}
          </div>

          <div className="space-y-4 p-5 bg-[var(--theme-bg)]/50 border border-[var(--theme-border)] rounded-xl">
            <h3 className="font-display font-semibold flex items-center gap-2">
              <ListPlus size={16} />
              {t('calc.score.stats')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Surfer" value={surfer} onChange={setSurfer} />
              <Input label="Board" value={board} onChange={setBoard} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input label="Crew 1" value={crew1} onChange={setCrew1} placeholder="e.g. Ninja One" />
              <Input label="Crew 2" value={crew2} onChange={setCrew2} placeholder="e.g. Billy" />
              <Input label="Crew 3" value={crew3} onChange={setCrew3} placeholder="e.g. Noon" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Historical Avg RPPM" type="number" min={0} value={avgRppm} onChange={(v) => setAvgRppm(Number(v))} />
              <Input label="Total Runs" type="number" min={0} value={runs} onChange={(v) => setRuns(Number(v))} />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-sm font-medium select-none text-[var(--theme-fg)]">
                <input 
                  type="checkbox" 
                  checked={isOutdated} 
                  onChange={(e) => setIsOutdated(e.target.checked)} 
                  className="w-4 h-4 rounded border-[var(--theme-border)] text-[var(--theme-accent)] focus:ring-[var(--theme-accent)]"
                />
                <span>Mark combo as Outdated (`outdated = true`)</span>
              </label>
            </div>
          </div>

          <div className="space-y-4 p-5 bg-purple-500/5 border border-purple-500/30 rounded-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <Plus size={64} />
            </div>
            <h3 className="font-display font-semibold text-purple-600 dark:text-purple-400 flex items-center gap-2">
              <Plus size={16} />
              {t('calc.score.add_run')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
              <Input label={t('calc.score.surfer_lvl')} type="number" min={1} max={20} value={newSLvl} onChange={setNewSLvl} />
              <Input label={t('calc.score.board_lvl')} type="number" min={1} max={20} value={newBLvl} onChange={setNewBLvl} />
              <Input label={t('calc.score.stars')} type="number" min={0} value={newStars} onChange={setNewStars} />
            </div>

            {/* Code Generator Extra Multipliers & Perks */}
            <div className="border-t border-purple-500/20 pt-4 space-y-3 relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-purple-500" />
                  <h4 className="font-display font-semibold text-sm">Extra Multipliers & Perks</h4>
                  {codeGenExtraMultipliers.length > 0 && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-500 font-medium">
                      {codeGenExtraMultipliers.length} active
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 items-center">
                  <button
                    onClick={() => {
                      setPresetsTarget('codegen');
                      setIsPresetsModalOpen(true);
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:border-[var(--theme-accent)] transition-colors flex items-center gap-1.5 font-medium"
                    title="Manage & apply saved multiplier presets"
                  >
                    <Sparkles size={13} className="text-amber-500" />
                    Presets Library
                  </button>
                  <button
                    onClick={() => setIsCodeGenAddingExtra(!isCodeGenAddingExtra)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-500 border border-purple-500/30 hover:bg-purple-500/20 transition-colors flex items-center gap-1 font-medium"
                  >
                    <Plus size={13} />
                    Custom Extra
                  </button>
                </div>
              </div>

              {/* Add Custom Extra Form for Code Gen */}
              <AnimatePresence>
                {isCodeGenAddingExtra && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-[var(--theme-bg)]/80 border border-[var(--theme-border)] rounded-xl space-y-3 overflow-hidden"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--theme-muted)]">
                      <span>Add Extra Multiplier Entry (Code Generator)</span>
                      <button onClick={() => setIsCodeGenAddingExtra(false)} className="hover:text-[var(--theme-fg)]">Cancel</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Name / Label</label>
                        <input
                          type="text"
                          placeholder="e.g. District Perk"
                          value={codeGenExtraName}
                          onChange={(e) => setCodeGenExtraName(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Timing Mode</label>
                        <select
                          value={codeGenExtraType}
                          onChange={(e) => setCodeGenExtraType(e.target.value as 'instant' | 'delayed')}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        >
                          <option value="instant">Instant (Active from start)</option>
                          <option value="delayed">Step / Delayed (+x per y time)</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Multiplier Value</label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          placeholder="e.g. 0.5"
                          value={codeGenExtraValue}
                          onChange={(e) => setCodeGenExtraValue(e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                        />
                      </div>

                      {codeGenExtraType === 'delayed' ? (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Interval (Mins)</label>
                            <input
                              type="number"
                              step="0.1"
                              min="0.1"
                              placeholder="0.5"
                              value={codeGenExtraInterval}
                              onChange={(e) => setCodeGenExtraInterval(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-[var(--theme-muted)] block mb-1">Max Count</label>
                            <input
                              type="number"
                              min="1"
                              placeholder="2"
                              value={codeGenExtraLimit}
                              onChange={(e) => setCodeGenExtraLimit(e.target.value)}
                              className="w-full px-3 py-1.5 text-xs bg-[var(--theme-card)] border border-[var(--theme-border)] rounded-lg focus:outline-none focus:border-[var(--theme-accent)]"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-end">
                          <Button onClick={handleAddCodeGenCustomExtra} className="w-full py-1.5 text-xs h-[32px]">
                            Save Multiplier
                          </Button>
                        </div>
                      )}
                    </div>

                    {codeGenExtraType === 'delayed' && (
                      <div className="flex justify-end pt-1">
                        <Button onClick={handleAddCodeGenCustomExtra} className="py-1.5 text-xs h-[32px] px-6">
                          Save Step Multiplier
                        </Button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Active Code Gen Extra Multipliers List */}
              {codeGenExtraMultipliers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {codeGenExtraMultipliers.map((item) => (
                    <div
                      key={item.id}
                      className="p-2.5 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)]/80 flex items-center justify-between text-xs gap-2"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-500 shrink-0">
                          {item.type === 'instant' ? <Zap size={14} /> : <Layers size={14} />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold truncate">{item.name}</p>
                          <p className="text-[var(--theme-muted)] text-[11px]">
                            {item.type === 'instant'
                              ? `+${item.value} Instant Multiplier`
                              : `+${item.value} every ${item.interval}m (Max ${item.limit}x)`}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => removeCodeGenExtraMultiplier(item.id)}
                        className="p-1.5 text-[var(--theme-muted)] hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
                        title="Remove multiplier"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[var(--theme-muted)] italic">
                  No extra multipliers active for run calculation.
                </p>
              )}
            </div>
            <div className="flex flex-col lg:flex-row gap-4 lg:items-end relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-1">
                <Input label={t('calc.score.duration')} type="number" min={0} value={newDur} onChange={setNewDur} placeholder="e.g. 60" />
                <Input label={t('calc.score.global_bonus')} type="number" min={0} value={newGb} onChange={setNewGb} placeholder="e.g. 726" />
                <Input label={t('calc.score.final_score')} type="number" min={0} value={newScore} onChange={setNewScore} placeholder="e.g. 50403020" />
              </div>
              <div className="flex justify-center mt-2 lg:mt-0 lg:mb-[2px]">
                <Button variant="success" onClick={addNewRun} className="w-full lg:w-auto px-6">{t('calc.score.calculate')}</Button>
              </div>
            </div>
            {calcError && <p className="text-red-500 text-sm relative z-10">{calcError}</p>}
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold flex items-center gap-2 text-[var(--theme-accent)]">
                <Code size={16} />
                {t('calc.score.lua')}
              </h3>
              <Button onClick={copyToClipboard} variant="ghost" className="p-2 h-auto text-[var(--theme-accent)] hover:bg-[var(--theme-accent)]/10" title={t('calc.score.copy')}>
                <Copy size={18} />
              </Button>
            </div>
            <div className="p-4 bg-[var(--theme-bg)] border border-[var(--theme-border)] shadow-inner text-[var(--theme-fg)] rounded-xl font-mono text-sm break-all relative">
              {outputCode}
            </div>
          </div>
        </CardContent>
      </Card>
      )}

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-6">
          <CardTitle>Fandom Data</CardTitle>
          <a 
            href="https://subway-surfer-city.fandom.com/wiki/Score_Farming_Meta" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center justify-center p-2 rounded-xl bg-[var(--theme-bg)] border border-[var(--theme-border)] hover:bg-[var(--theme-border)]/50 transition-colors text-[var(--theme-fg)]" 
            title="View Score Farming Meta on Fandom"
          >
            <ExternalLink size={16} />
          </a>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-12 opacity-50">
              <div className="animate-pulse flex items-center gap-2">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-current rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          ) : error ? (
            <p className="text-sm text-red-500 p-4 bg-red-500/10 rounded-xl border border-red-500/20">{t('table.error')}: {error}</p>
          ) : (
            <Table 
              headers={headers} 
              rows={rows} 
              onRowClick={(row) => {
                const [rSurfer, rBoard] = row;
                const rawItem = data.find(item => item.surfer === String(rSurfer) && item.board === String(rBoard));
                if (!rawItem) return;
                const rRppm = rawItem.avg_rppm;
                const rRuns = rawItem.runs;
                setVRppmExp(String(rRppm));
                setVRppmDur(String(rRppm));
                if (isDeveloper) {
                  setSurfer(String(rSurfer));
                  setBoard(String(rBoard));
                  setCrew1(rawItem.crew1 || '');
                  setCrew2(rawItem.crew2 || '');
                  setCrew3(rawItem.crew3 || '');
                  setAvgRppm(rRppm);
                  setRuns(rRuns);
                  const outdatedVal = !!rawItem.outdated;
                  setIsOutdated(outdatedVal);
                  const outdatedStr = outdatedVal ? ', outdated = true' : '';
                  const crew1Str = rawItem.crew1 ? `, crew1 = "${rawItem.crew1}"` : '';
                  const crew2Str = rawItem.crew2 ? `, crew2 = "${rawItem.crew2}"` : '';
                  const crew3Str = rawItem.crew3 ? `, crew3 = "${rawItem.crew3}"` : '';
                  setImportStr(`{ surfer = "${rSurfer}", board = "${rBoard}"${crew1Str}${crew2Str}${crew3Str}, avg_rppm = ${rRppm}, runs = ${rRuns}${outdatedStr} },`);
                }
                addToast(`Loaded stats for ${rSurfer} (${rBoard})`, 'info');
              }}
            />
          )}
        </CardContent>
      </Card>

      {/* Multiplier Presets Modal */}
      <ExtraPresetsModal
        isOpen={isPresetsModalOpen}
        onClose={() => setIsPresetsModalOpen(false)}
        onApplyPreset={handleApplyPreset}
      />
    </div>
  );
}
