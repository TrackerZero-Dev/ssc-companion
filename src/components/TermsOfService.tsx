import React from 'react';
import { FileText } from 'lucide-react';

export function TermsOfService() {
  return (
    <div className="max-w-3xl mx-auto pb-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4 text-[var(--theme-accent)]">
        <FileText size={32} />
        <h1 className="text-3xl font-display font-bold">Terms of Service</h1>
      </div>
      
      <div className="space-y-6 text-[var(--theme-muted)] leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">1. Acceptance of Terms</h2>
        <p>By accessing and using this application, you accept and agree to be bound by the terms and provision of this agreement.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">2. Disclaimer</h2>
        <p>This is a community-driven, unofficial tool. We are not affiliated with, endorsed by, or sponsored by SYBO Games or Kiloo. Subway Surfers City and all related assets are property of SYBO Games. The calculations and data provided by this tool are based on community research and are not guaranteed to be 100% accurate.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">3. User Conduct</h2>
        <p>You agree to use this tool only for lawful purposes. You are prohibited from using this tool to facilitate cheating, exploiting, or violating the terms of service of the official Subway Surfers City game.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">4. Modifications</h2>
        <p>We reserve the right to modify or discontinue, temporarily or permanently, the tool (or any part thereof) with or without notice at any time.</p>
      </div>
    </div>
  );
}