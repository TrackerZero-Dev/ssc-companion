import React from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardHeader, CardTitle, CardContent } from './ui/index';
import { Calculator, Target, Info, Coins, Zap, Lightbulb, Code2 } from 'lucide-react';

export function InfoTab({ isDeveloper }: { isDeveloper: boolean }) {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] rounded-lg">
              <Coins size={24} />
            </div>
            {t('info.coin.title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Info size={18} className="text-[var(--theme-muted)]" />
              {t('info.coin.cpm_title')}
            </h3>
            <p className="text-[var(--theme-muted)] leading-relaxed text-sm sm:text-base">
              {t('info.coin.cpm_desc')}
            </p>
            <div className="bg-[var(--theme-bg)] p-4 rounded-xl border border-[var(--theme-border)] mt-2 font-mono text-sm text-[var(--theme-accent)]">
              CPM = Coins / Duration
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Calculator size={18} className="text-[var(--theme-muted)]" />
              Expected Calculations
            </h3>
            <div className="bg-[var(--theme-bg)] p-4 rounded-xl border border-[var(--theme-border)] space-y-3 font-mono text-sm text-[var(--theme-accent)]">
              <p>Expected Coins = Duration × Target CPM</p>
              <p>Expected Duration = Target Coins / Target CPM</p>
            </div>
          </div>

          {isDeveloper && (
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Code2 size={18} />
                Generator Math (Developer)
              </h3>
              <div className="bg-slate-500/5 p-4 rounded-xl border border-slate-500/20 space-y-3 font-mono text-sm text-slate-600 dark:text-slate-400">
                <p>Calculates CPM exactly using the base formula:</p>
                <p>CPM = floor(Coins / Duration)</p>
                <p>Then groups data by surfer/board and averages CPM across multiple runs.</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <div className="p-2 bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] rounded-lg">
              <Target size={24} />
            </div>
            {t('info.score.title')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Info size={18} className="text-[var(--theme-muted)]" />
              {t('info.score.rppm_title')}
            </h3>
            <p className="text-[var(--theme-muted)] leading-relaxed text-sm sm:text-base">
              {t('info.score.rppm_desc')}
            </p>
            <div className="bg-[var(--theme-bg)] p-4 rounded-xl border border-[var(--theme-border)] mt-2 font-mono text-sm text-[var(--theme-accent)]">
              RPPM = floor( Score / (Total_Multiplier × Global_Multiplier × Duration × Speed_Factor) )
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Zap size={18} className="text-[var(--theme-muted)]" />
              Multipliers & Speed Factor
            </h3>
            <div className="bg-[var(--theme-bg)] p-4 rounded-xl border border-[var(--theme-border)] space-y-3 font-mono text-sm text-[var(--theme-accent)]">
              <p>Base_Multiplier = Surfer_Multiplier + Board_Multiplier</p>
              <p className="pl-4 text-[var(--theme-muted)]">Surfer_Multiplier = Lvl ≥ 20 ? 11 : 1 + (Lvl - 1) × 0.5</p>
              <p className="pl-4 text-[var(--theme-muted)]">Board_Multiplier = 1 + floor(Lvl / 2) × 0.2</p>
              <p className="mt-2">Effective_Star_Multiplier = Sum(max(0, Duration - Star_Spawn_Time)) / Duration</p>
              <p className="pl-4 text-[var(--theme-muted)]">Note: Star spawns occur every 1.5 minutes</p>
              <p className="pl-4 text-[var(--theme-muted)]">Example for 10 min run (3 stars): (8.5m + 7m + 5.5m) / 10 = 2.1</p>
              
              <p className="mt-2 text-amber-500 font-semibold">Effective_Extra_Multiplier (Perks & Boosters):</p>
              <p className="pl-4 text-[var(--theme-muted)]">• Instant Boosters: Added directly to Total_Multiplier for 100% of run duration.</p>
              <p className="pl-4 text-[var(--theme-muted)]">• Step / Delayed Perks (e.g. +0.5 per 1.5 min, max 2):</p>
              <p className="pl-8 text-[var(--theme-muted)]">Effective_Step_Contribution = Sum( max(0, Duration - Step_Activation_Time) / Duration × Step_Value )</p>
              <p className="pl-8 text-[var(--theme-muted)]">Example for 10 min run with Perk (+0.5 at 1.5m & 3.0m):</p>
              <p className="pl-8 text-[var(--theme-muted)]">Step 1 (1.5m): (10 - 1.5) / 10 × 0.5 = 0.425</p>
              <p className="pl-8 text-[var(--theme-muted)]">Step 2 (3.0m): (10 - 3.0) / 10 × 0.5 = 0.350</p>
              <p className="pl-8 text-[var(--theme-muted)]">Total Extra Multiplier = 0.425 + 0.350 = +0.775 Effective Boost</p>

              <p className="mt-2">Total_Multiplier = Base_Multiplier + Effective_Star_Multiplier + Effective_Extra_Multiplier</p>
              <p className="mt-2">Global_Multiplier = 1 + (Global_Bonus / 100)</p>
              <div className="mt-2 space-y-1">
                <p>Speed_Factor = Total_Accumulated_Speed / Duration</p>
                <p className="pl-4 text-[var(--theme-muted)]">The speed starts at x0.5 and jumps by +x0.1 after every full minute, capping at x1.0 after 5 minutes.</p>
                <p className="pl-4 text-[var(--theme-muted)]">Example for 10 min run: (1m @ x0.5) + (1m @ x0.6) + (1m @ x0.7) + (1m @ x0.8) + (1m @ x0.9) + (5m @ x1.0) = 8.5. Factor = 8.5 / 10 = 0.85</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Calculator size={18} className="text-[var(--theme-muted)]" />
              Expected Calculations
            </h3>
            <div className="bg-[var(--theme-bg)] p-4 rounded-xl border border-[var(--theme-border)] space-y-3 font-mono text-sm text-[var(--theme-accent)]">
              <p>Expected Score = RPPM × Total_Multiplier × Global_Multiplier × Duration × Speed_Factor</p>
              <p className="mt-2 text-[var(--theme-muted)]">// Expected Duration is calculated iteratively because Total_Multiplier (via stars) and Speed_Factor depend on Duration.</p>
              <p>Duration_Next = Score / (RPPM × Total_Multiplier(Duration_Prev) × Global_Multiplier × Speed_Factor(Duration_Prev))</p>
            </div>
          </div>

          {isDeveloper && (
            <div className="space-y-3">
              <h3 className="font-display font-semibold text-lg flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Code2 size={18} />
                Generator Math (Developer)
              </h3>
              <div className="bg-slate-500/5 p-4 rounded-xl border border-slate-500/20 space-y-3 font-mono text-sm text-slate-600 dark:text-slate-400">
                <p>Calculates exact RPPM for each logged run by reverse-engineering the score formula.</p>
                <p>Generator then computes average RPPM across identical setups.</p>
                <p>RPPM = floor( Score / (Total_Multiplier × Global_Multiplier × Duration × Speed_Factor) )</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
