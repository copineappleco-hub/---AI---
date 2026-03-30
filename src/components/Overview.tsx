import React from "react";
import { WeeklyMetrics } from "../types";
import { motion } from "motion/react";
import { TrendingUp, Users, Navigation, Phone, Heart } from "lucide-react";

interface OverviewProps {
  onNext: () => void;
  metrics: WeeklyMetrics;
}

export default function Overview({ onNext, metrics }: OverviewProps) {
  return (
    <div className="flex-1 flex flex-col px-8 pt-4">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="text-[10px] font-bold text-brand tracking-[2px] uppercase mb-2">
          Weekly Report / {metrics.startDate}
        </div>
        <h1 className="text-[32px] font-bold text-white leading-[1.1] tracking-tight">
          这周这笔钱，<br />
          <span className="text-white/40">花得怎么样</span>
        </h1>
      </motion.div>

      {/* Main Budget Display */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="relative glass rounded-[32px] p-8 mb-6 overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <TrendingUp size={80} strokeWidth={1} />
        </div>
        
        <div className="text-[11px] text-white/30 font-bold uppercase tracking-[1px] mb-2">本周投入总额</div>
        <div className="flex items-baseline gap-1">
          <span className="text-[56px] font-bold text-white font-mono leading-none tracking-tighter">
            {metrics.budget.toLocaleString()}
          </span>
          <span className="text-xl text-white/40 font-medium">CNY</span>
        </div>
        
        <div className="mt-6 flex items-center gap-2">
          <div className="h-1.5 flex-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "65%" }}
              transition={{ duration: 1, delay: 0.5 }}
              className="h-full bg-brand shadow-[0_0_10px_rgba(0,122,255,0.5)]" 
            />
          </div>
          <span className="text-[10px] font-mono text-white/40">65% OF AVG</span>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <MiniMetric icon={<Users size={14} />} value={metrics.customers} label="到店顾客" delay={0.3} />
        <MiniMetric icon={<Navigation size={14} />} value={metrics.navigationClicks} label="导航点击" delay={0.4} />
        <MiniMetric icon={<Phone size={14} />} value={metrics.calls} label="电话咨询" delay={0.5} />
        <MiniMetric icon={<Heart size={14} />} value={metrics.favorites} label="收藏访问" delay={0.6} />
      </div>

      {/* CTA Section */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-auto pb-8"
      >
        <button
          onClick={onNext}
          className="w-full h-[64px] bg-brand hover:bg-brand-light text-white rounded-2xl text-[15px] font-bold tracking-tight shadow-[0_20px_40px_rgba(0,122,255,0.2)] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          开始深度解读
          <ChevronRight size={18} />
        </button>
      </motion.div>
    </div>
  );
}

function MiniMetric({ icon, value, label, delay }: { icon: React.ReactNode; value: number; label: string; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="glass rounded-2xl p-4 flex flex-col gap-2"
    >
      <div className="flex items-center gap-2 text-white/30">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-[0.5px]">{label}</span>
      </div>
      <div className="text-2xl font-bold text-white font-mono leading-none">{value}</div>
    </motion.div>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
