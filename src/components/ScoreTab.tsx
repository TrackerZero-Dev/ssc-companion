import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Table } from './ui/index';
import { ScoreData } from '../utils/fandomApi';
import { Calculator, Target, Clock, Copy, Code, ListPlus, Wand2, Plus, ArrowRight, Settings2, ExternalLink } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';

export function ScoreTab({ data, loading, error, isContributor }: { data: ScoreData[], loading: boolean, error: string | null, isContributor: boolean }) {
  const { t } = useTranslation();

  const [importStr, setImportStr] = useState('');
  const [surfer, setSurfer] = useState('');
  const [board, setBoard] = useState('');
  const [avgRppm, setAvgRppm] = useState<number>(0);
  const [runs, setRuns] = useState<number>(0);
  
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
  
  const [vDurRppm, setVDurRppm] = useState<string>('');
  const [vScoreRppm, setVScoreRppm] = useState<string>('');
  
  const [vDurExp, setVDurExp] = useState<string>('');
  const [vRppmExp, setVRppmExp] = useState<string>('');
  
  const [vScoreDur, setVScoreDur] = useState<string>('');
  const [vRppmDur, setVRppmDur] = useState<string>('');

  const parseCode = () => {
    setParseError(false);
    if (!importStr.trim()) return;
    
    const mSurfer = importStr.match(/surfer\s*=\s*"([^"]+)"/) || importStr.match(/surfer\s*=\s*([^,]+)/);
    const mBoard = importStr.match(/board\s*=\s*"([^"]+)"/) || importStr.match(/board\s*=\s*([^,]+)/);
    const mAvgRppm = importStr.match(/avg_rppm\s*=\s*([\d\.]+)/);
    const mRuns = importStr.match(/runs\s*=\s*([\d\.]+)/);

    if (mSurfer || mBoard || mAvgRppm || mRuns) {
      if (mSurfer) setSurfer(mSurfer[1].trim());
      if (mBoard) setBoard(mBoard[1].trim());
      if (mAvgRppm) setAvgRppm(parseInt(mAvgRppm[1], 10));
      if (mRuns) setRuns(parseInt(mRuns[1], 10));
      addToast("Code parsed successfully!", 'success');
    } else {
      setParseError(true);
    }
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

    const total_m = m_surfer + m_board + eff_stars;
    const global_m = 1 + (gb / 100);
    const run_rppm = Math.floor(score / (total_m * global_m * dur * eff_speed));

    const curRuns = runs || 0;
    const curAvgRppm = avgRppm || 0;
    
    setAvgRppm(Math.round(((curAvgRppm * curRuns) + run_rppm) / (curRuns + 1)));
    setRuns(curRuns + 1);

    addToast(`Run RPPM calculated: ${run_rppm.toLocaleString('en-US')}. Averages updated!`, 'success');
  };

  useEffect(() => {
    setOutputCode(`{ surfer = "${surfer}", board = "${board}", avg_rppm = ${avgRppm}, runs = ${runs} },`);
  }, [surfer, board, avgRppm, runs]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputCode).then(() => {
      addToast("Copied to clipboard!", 'success');
    }).catch(() => {
      addToast("Failed to copy.", 'error');
    });
  };

  const headers = [t('table.surfer'), t('table.board'), t('table.avg_rppm'), t('table.runs')];
  const rows = data.map(d => [d.surfer, d.board, d.avg_rppm, d.runs]);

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
      const total_m = base_m + getEffStars(stars, dur);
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
      const total_m = base_m + getEffStars(stars, dur);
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
      for (let i = 0; i < 15; i++) {
        let eff_stars = getEffStars(stars, dur);
        let eff_speed = getEffSpeed(dur);
        let total_m = base_m + eff_stars;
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
          <CardHeader className="bg-[var(--theme-bg)]/50">
            <CardTitle className="text-lg flex items-center gap-2">
              <Settings2 size={18} className="text-[var(--theme-accent)]" />
              Base Stats
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5">
            <Input label={t('viewer.calc.score.surfer_lvl')} type="number" min={1} max={20} value={vSLvl} onChange={setVSLvl} />
            <Input label={t('viewer.calc.score.board_lvl')} type="number" min={1} max={20} value={vBLvl} onChange={setVBLvl} />
            <Input label="Secret Stars Collected" type="number" min={0} value={vStars} onChange={setVStars} />
            <Input label={t('viewer.calc.score.global_bonus')} type="number" min={0} value={vGb} onChange={setVGb} />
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

      {isContributor && (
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="Historical Avg RPPM" type="number" min={0} value={avgRppm} onChange={(v) => setAvgRppm(Number(v))} />
              <Input label="Total Runs" type="number" min={0} value={runs} onChange={(v) => setRuns(Number(v))} />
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
                const [rSurfer, rBoard, rRppm, rRuns] = row;
                setVRppmExp(String(rRppm));
                setVRppmDur(String(rRppm));
                if (isContributor) {
                  setSurfer(String(rSurfer));
                  setBoard(String(rBoard));
                  setAvgRppm(Number(rRppm));
                  setRuns(Number(rRuns));
                  setImportStr(`{ surfer = "${rSurfer}", board = "${rBoard}", avg_rppm = ${rRppm}, runs = ${rRuns} },`);
                }
                addToast(`Loaded stats for ${rSurfer} (${rBoard})`, 'info');
              }}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
