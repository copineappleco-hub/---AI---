/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, Signal, Wifi, BatteryFull, LayoutDashboard, Smartphone } from 'lucide-react';
import { Screen, UserAnswers } from './types';
import { WEEKLY_METRICS } from './constants';
import Overview from './components/Overview';
import Question1 from './components/Question1';
import Question2 from './components/Question2';
import Result from './components/Result';
import { cn } from './lib/utils';

export default function App() {
  const [screen, setScreen] = useState<Screen>('overview');
  const [answers, setAnswers] = useState<UserAnswers>({
    spending: null,
    spendingNote: '',
    loyalty: null,
    loyaltyNote: '',
  });

  const goBack = () => {
    if (screen === 'q1') setScreen('overview');
    if (screen === 'q2') setScreen('q1');
    if (screen === 'result') setScreen('q2');
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center selection:bg-brand selection:text-white font-sans overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Desktop Dashboard Sidebar (Visible on large screens) */}
      <div className="hidden xl:flex fixed left-12 top-1/2 -translate-y-1/2 flex-col gap-12 z-50">
        <div className="space-y-2">
          <div className="text-[10px] tracking-[3px] font-bold text-white/20 uppercase">Insight Engine</div>
          <div className="text-2xl font-bold text-white tracking-tight">AI 投放助手</div>
        </div>
        
        <nav className="flex flex-col gap-6">
          <NavItem active={screen === 'overview'} label="数据概览" icon={<LayoutDashboard size={18} />} />
          <NavItem active={screen === 'q1' || screen === 'q2'} label="商家调研" icon={<Smartphone size={18} />} />
          <NavItem active={screen === 'result'} label="AI 解读" icon={<Signal size={18} />} />
        </nav>

        <div className="pt-12 border-t border-white/5">
          <div className="text-[10px] text-white/20 font-mono">VERSION 2.4.0</div>
        </div>
      </div>

      {/* Phone Frame Container */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[393px] h-[852px] sm:h-[852px] flex flex-col"
      >
        {/* Physical Frame (Only visible on larger screens) */}
        <div className="hidden sm:block absolute inset-0 bg-[#1A1A1A] rounded-[54px] shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_40px_100px_rgba(0,0,0,0.8)] pointer-events-none" />
        <div className="hidden sm:block absolute inset-[12px] bg-black rounded-[42px] pointer-events-none" />

        {/* Screen Content */}
        <div className="relative w-full h-full sm:h-[828px] sm:mt-[12px] sm:mx-auto sm:w-[369px] bg-bg-dark rounded-[42px] overflow-hidden flex flex-col border border-white/5">
          {/* Status Bar */}
          <div className="flex-shrink-0 h-[54px] px-8 pt-4 flex items-start justify-between z-[200]">
            <span className="text-[14px] font-bold text-white/90 font-mono">9:41</span>
            <div className="flex items-center gap-1.5 text-white/60">
              <Signal size={14} />
              <Wifi size={14} />
              <BatteryFull size={20} />
            </div>
          </div>

          {/* Dynamic Island (Visual only) */}
          <div className="absolute top-[11px] left-1/2 -translate-x-1/2 w-[110px] h-[30px] bg-black rounded-[20px] z-[300] border border-white/5" />

          {/* Navigation Bar */}
          {screen !== 'overview' && (
            <div className="flex-shrink-0 px-6 py-2 flex items-center justify-between z-[200]">
              <button
                onClick={goBack}
                className="w-10 h-10 glass rounded-full flex items-center justify-center active:scale-90 transition-transform"
              >
                <ChevronLeft size={20} strokeWidth={2.5} />
              </button>
              <div className="flex flex-col items-center">
                <span className="text-[11px] font-bold text-white/30 tracking-[1px] uppercase">
                  {screen === 'result' ? 'Insight' : 'Survey'}
                </span>
                <span className="text-[14px] font-bold text-white">
                  {screen === 'result' ? '本周解读' : '告诉我你的店'}
                </span>
              </div>
              <div className="w-10" /> {/* Spacer */}
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 flex flex-col"
              >
                {screen === 'overview' && (
                  <Overview onNext={() => setScreen('q1')} metrics={WEEKLY_METRICS} />
                )}
                {screen === 'q1' && (
                  <Question1
                    answers={answers}
                    setAnswers={setAnswers}
                    onNext={() => setScreen('q2')}
                  />
                )}
                {screen === 'q2' && (
                  <Question2
                    answers={answers}
                    setAnswers={setAnswers}
                    onNext={() => setScreen('result')}
                  />
                )}
                {screen === 'result' && (
                  <Result answers={answers} metrics={WEEKLY_METRICS} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Progress Indicator (Fixed at bottom) */}
          <div className="h-16 flex flex-col items-center justify-center gap-4 px-8 pb-6 bg-gradient-to-t from-bg-dark to-transparent z-[200]">
            <div className="flex items-center justify-center gap-2">
              <ProgressDot active={screen === 'overview'} />
              <ProgressDot active={screen === 'q1'} />
              <ProgressDot active={screen === 'q2'} />
              <ProgressDot active={screen === 'result'} />
            </div>
            {/* Home Indicator */}
            <div className="w-[120px] h-[5px] bg-white/20 rounded-full" />
          </div>
        </div>
      </motion.div>

      {/* Desktop Footer */}
      <div className="hidden xl:block fixed bottom-12 right-12 text-[10px] tracking-[2px] font-bold text-white/10 uppercase">
        © 2026 AI INSIGHT ENGINE
      </div>
    </div>
  );
}

function NavItem({ active, label, icon }: { active: boolean; label: string; icon: React.ReactNode }) {
  return (
    <div className={cn(
      "flex items-center gap-4 transition-all duration-500",
      active ? "text-brand translate-x-2" : "text-white/20 hover:text-white/40"
    )}>
      <div className={cn(
        "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
        active ? "bg-brand/10 shadow-[0_0_20px_rgba(0,122,255,0.2)]" : "bg-white/5"
      )}>
        {icon}
      </div>
      <span className="text-sm font-bold tracking-tight">{label}</span>
    </div>
  );
}

function ProgressDot({ active }: { active: boolean }) {
  return (
    <div className={cn(
      "h-1 rounded-full transition-all duration-500",
      active ? "w-8 bg-brand" : "w-2 bg-white/10"
    )} />
  );
}
