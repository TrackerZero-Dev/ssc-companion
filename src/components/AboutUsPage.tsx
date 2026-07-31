import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui';
import { Info, Sparkles, Heart, Rocket } from 'lucide-react';
import { motion } from 'motion/react';

export function AboutUsPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h1 className="text-3xl sm:text-4xl font-display font-bold mb-4 bg-gradient-to-r from-[var(--theme-accent)] to-blue-500 dark:to-yellow-300 bg-clip-text text-transparent">
          About Us
        </h1>
        <p className="text-lg text-[var(--theme-muted)] max-w-2xl mx-auto">
          Learn more about the vision and purpose behind SSC Companion.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="h-full bg-[var(--theme-card)] border-[var(--theme-border)]">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Rocket size={20} />
              </div>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[var(--theme-muted)] leading-relaxed">
                SSC Companion was built to provide the most accurate, user-friendly, and comprehensive toolkit for Subway Surfers City players. We aim to help the community optimize their farming rates, plan their upgrades efficiently, and maximize their overall in-game experience.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full bg-[var(--theme-card)] border-[var(--theme-border)]">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Heart size={20} />
              </div>
              <CardTitle>Community Driven</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[var(--theme-muted)] leading-relaxed">
                We believe in the power of crowdsourced knowledge. This platform aggregates data contributed by dedicated players from around the world. By pooling our resources and findings, we create a reliable hub of information that benefits everyone.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="md:col-span-2"
        >
          <Card className="bg-[var(--theme-card)] border-[var(--theme-border)]">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className="w-10 h-10 rounded-xl bg-[var(--theme-accent)]/10 flex items-center justify-center text-[var(--theme-accent)]">
                <Sparkles size={20} />
              </div>
              <CardTitle>The Project</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-[var(--theme-muted)] leading-relaxed">
                SSC Companion is an independent project created out of a passion for the game and a desire to give back to the community. We are not officially affiliated with SYBO Games or Kiloo, but rather exist as a dedicated fan resource.
              </p>
              <p className="text-[var(--theme-muted)] leading-relaxed">
                From calculating exact Coin and Score RPPM (Runs Per Minute) to planning your next major upgrade, every feature is designed with clarity and usefulness in mind. Thank you to everyone who has contributed data or supported the project!
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
