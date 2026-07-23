import React from 'react';
import { Shield } from 'lucide-react';

export function PrivacyPolicy() {
  return (
    <div className="max-w-3xl mx-auto pb-4 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4 text-[var(--theme-accent)]">
        <Shield size={32} />
        <h1 className="text-3xl font-display font-bold">Privacy Policy</h1>
      </div>
      
      <div className="space-y-6 text-[var(--theme-muted)] leading-relaxed">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">1. Information Collection</h2>
        <p>We do not collect any personal data. All data generated and processed by this application is stored locally on your device via localStorage. We do not use cookies or any third-party tracking scripts.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">2. Use of Data</h2>
        <p>The calculations, preferences, and state (such as dark mode and selected tabs) are saved directly in your browser to enhance your experience. This data never leaves your device.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">3. Third-Party Services</h2>
        <p>This application may contain links to external sites (such as the Subway Surfers City Fandom Wiki) for informational purposes. We are not responsible for the privacy practices of those sites.</p>
        
        <h2 className="text-xl font-bold text-[var(--theme-fg)] mt-8">4. Changes to This Policy</h2>
        <p>We may update our Privacy Policy from time to time. Since we don't collect user information, no notifications will be sent regarding updates. The updated policy will be available on this page.</p>
      </div>
    </div>
  );
}