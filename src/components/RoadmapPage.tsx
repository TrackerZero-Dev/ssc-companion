import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui';
import { MapPin, Calendar, CheckCircle2, Sparkles, Rocket, Zap, ShieldCheck, Cpu, Code2, Award, Database } from 'lucide-react';
import { motion } from 'motion/react';

interface Milestone {
  date: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  badge: string;
  badgeColor: string;
  highlights: string[];
}

const milestones: Milestone[] = [
  {
    date: 'July 19, 2026',
    title: 'Platform Foundation & Core Mechanics',
    subtitle: 'Standardized rate calculation algorithms & responsive design',
    icon: Rocket,
    badge: 'Core Engine',
    badgeColor: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    highlights: [
      'Built SSC Companion architecture with responsive dark & light modes and i18n support.',
      'Designed exact normalized RPPM (Raw Points Per Minute) & CPM (Coins Per Minute) math engines.'
    ]
  },
  {
    date: 'July 20, 2026',
    title: 'Advanced Rate Calculations',
    subtitle: 'Accounting for progressive game elements',
    icon: ShieldCheck,
    badge: 'Mathematics',
    badgeColor: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    highlights: [
      'Accounted for progressive game speed ramps and temporary secret star boost duration curves.',
      'Created intuitive interactive calculators for run score and coin duration estimation.'
    ]
  },
  {
    date: 'July 21, 2026',
    title: 'Fandom Wiki Sync & Upgrade Cost Planner',
    subtitle: 'Crowdsourced run database & multi-target upgrade planner',
    icon: Cpu,
    badge: 'Data & Planner',
    badgeColor: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    highlights: [
      'Integrated live crowdsourced Fandom Wiki data fetching for Surfer & Board multiplier stats.',
      'Developed multi-surfer & multi-board upgrade cost calculator to project coin and token needs.',
      'Added grand total aggregators for coin and character-specific token requirements.'
    ]
  },
  {
    date: 'July 22, 2026',
    title: 'Custom Extra Multipliers',
    subtitle: 'Time-series effective multiplier math for special abilities',
    icon: Zap,
    badge: 'Perk Calculations',
    badgeColor: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    highlights: [
      'Engineered support for Instant and Time-Step / Delayed extra multipliers.',
      'Implemented duration-weighted average equations for interval-based perks.',
      'Accurately solved RPPM variance for star doubling perks and district bonus scaling.'
    ]
  },
  {
    date: 'July 23, 2026',
    title: 'Presets Library & Persisted Perks',
    subtitle: 'Quick-apply presets modal & client-side custom preset storage',
    icon: Sparkles,
    badge: 'Presets Engine',
    badgeColor: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
    highlights: [
      'Created Multiplier Presets Library featuring character perks (Fresh Perk 3, Wei Perk 3, Zara Perk 3).',
      'Built custom preset creation, editing, and deletion interfaces with localStorage persistence.',
      'Enabled 1-click preset application directly into active calculator runs.'
    ]
  },
  {
    date: 'July 24, 2026',
    title: 'Platform Enhancements & Documentation',
    subtitle: 'Polishing UX and finalizing core documentation pages',
    icon: Code2,
    badge: 'Suite & Content',
    badgeColor: 'bg-pink-500/10 text-pink-500 border-pink-500/20',
    highlights: [
      'Added comprehensive Privacy Policy, Terms of Service, and Credits pages.',
      'Refined Upgrade UI with support for dynamic list modifications and bottom-card add access.',
      'Integrated Project Roadmap to transparently share development journey.'
    ]
  },
  {
    date: 'July 26, 2026',
    title: 'Data Reliability & Parser Improvements',
    subtitle: 'Outdated combo tracking and robust Lua parsing',
    icon: Database,
    badge: 'Data Integrity',
    badgeColor: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    highlights: [
      'Added support for tracking and marking outdated surfer/board combos in Fandom data.',
      'Implemented custom premium tooltips and warning indicators for outdated combinations.',
      'Upgraded Lua parser to robustly handle both single-line and multi-line comments.'
    ]
  }
];

export function RoadmapPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl mx-auto py-2">
      {/* Hero Banner */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--theme-accent)]/10 text-[var(--theme-accent)] border border-[var(--theme-accent)]/20 text-xs font-semibold uppercase tracking-wider">
          <Award size={14} /> Project Milestone Tracker
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight bg-gradient-to-r from-[var(--theme-fg)] via-[var(--theme-accent)] to-purple-500 bg-clip-text text-transparent">
          SSC Companion Roadmap
        </h1>
        <p className="text-sm sm:text-base text-[var(--theme-muted)] max-w-2xl mx-auto leading-relaxed">
          From basic RPPM equations to advanced multi-perk engines and code generators — explore the major milestones achieved during development.
        </p>
      </div>

      {/* Progress Stats Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="text-center p-4">
          <p className="text-xs text-[var(--theme-muted)] font-medium uppercase tracking-wider mb-1">Features</p>
          <p className="text-2xl font-bold font-display text-[var(--theme-accent)]">7 Major</p>
        </Card>
        <Card className="text-center p-4">
          <p className="text-xs text-[var(--theme-muted)] font-medium uppercase tracking-wider mb-1">Status</p>
          <p className="text-2xl font-bold font-display text-emerald-500">Active</p>
        </Card>
        <Card className="text-center p-4">
          <p className="text-xs text-[var(--theme-muted)] font-medium uppercase tracking-wider mb-1">Community</p>
          <p className="text-2xl font-bold font-display text-purple-500">Driven</p>
        </Card>
      </div>

      {/* Timeline Milestones */}
      <div className="relative border-l-2 border-[var(--theme-border)]/80 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-10">
        {milestones.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div 
              key={m.date}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Icon Badge */}
              <div className="absolute -left-[43px] sm:-left-[51px] top-1.5 w-10 h-10 rounded-full bg-[var(--theme-card)] border-2 border-[var(--theme-accent)] flex items-center justify-center text-[var(--theme-accent)] shadow-md group-hover:scale-110 transition-transform">
                <Icon size={18} />
              </div>

              {/* Card Container */}
              <Card className="overflow-hidden border border-[var(--theme-border)]/80 hover:border-[var(--theme-accent)]/50 transition-all shadow-sm">
                <CardHeader className="pb-3 border-b border-[var(--theme-border)]/40 bg-[var(--theme-bg)]/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm px-2.5 py-0.5 rounded-lg bg-[var(--theme-accent)] text-white shadow-xs">
                        Update {idx + 1}
                      </span>
                      <span className="text-xs text-[var(--theme-muted)] flex items-center gap-1 font-medium">
                        <Calendar size={13} /> {m.date}
                      </span>
                    </div>

                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${m.badgeColor}`}>
                      {m.badge}
                    </span>
                  </div>

                  <CardTitle className="text-lg sm:text-xl pt-2 font-display">
                    {m.title}
                  </CardTitle>
                  <p className="text-xs sm:text-sm text-[var(--theme-muted)]">
                    {m.subtitle}
                  </p>
                </CardHeader>

                <CardContent className="pt-4 space-y-2">
                  <p className="text-xs font-semibold text-[var(--theme-muted)] uppercase tracking-wider mb-2">Key Accomplishments</p>
                  <ul className="space-y-2">
                    {m.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--theme-fg)]">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Footer Banner */}
      <Card className="bg-gradient-to-r from-[var(--theme-accent)]/10 via-purple-500/10 to-blue-500/10 border border-[var(--theme-accent)]/20 p-6 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-[var(--theme-accent)] font-bold font-display">
          <ShieldCheck size={20} /> Continuous Enhancement Engine
        </div>
        <p className="text-xs sm:text-sm text-[var(--theme-muted)] max-w-xl mx-auto">
          SSC Companion continues to evolve based on Subway Surfers City community feedback, character updates, and Fandom data entries.
        </p>
      </Card>
    </div>
  );
}
