import { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { UserAnswers, WeeklyMetrics } from '../types';
import { ChevronDown, ChevronRight, Share2, Check, Sparkles, AlertCircle, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface ResultProps {
  answers: UserAnswers;
  metrics: WeeklyMetrics;
}

interface AIInsight {
  headline: string;
  badge: string;
  analysis: string;
  reasons: string[];
  nextSteps: string[];
}

export default function Result({ answers, metrics }: ResultProps) {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAccOpen, setIsAccOpen] = useState(false);
  const [isShared, setIsShared] = useState(false);

  useEffect(() => {
    async function generateInsight() {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `
            你是一个资深的广告投放专家，专门为小商家提供通俗易懂的投放建议。
            本周投放数据：
            - 预算：${metrics.budget}元
            - 到店顾客：${metrics.customers}人
            - 导航点击：${metrics.navigationClicks}次
            - 电话咨询：${metrics.calls}次
            - 收藏/主页访问：${metrics.favorites}次

            商家反馈：
            - 顾客客单价：${answers.spending} (${answers.spendingNote || '无补充'})
            - 顾客忠诚度/复购情况：${answers.loyalty} (${answers.loyaltyNote || '无补充'})

            请根据以上信息，生成一份本周投放解读。
            要求：
            1. 语气专业但亲切，不要用太多专业术语。
            2. headline 要简短有力，直接指出核心问题或亮点。
            3. badge 是一个简短的状态标签，如 "⚠ 谨慎扩预算" 或 "✓ 建议小幅增量"。
            4. analysis 是详细的分析文本。
            5. reasons 是分析背后的逻辑点（3-4个）。
            6. nextSteps 是给商家的具体行动建议（2-3个）。
          `,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING },
                badge: { type: Type.STRING },
                analysis: { type: Type.STRING },
                reasons: { type: Type.ARRAY, items: { type: Type.STRING } },
                nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ["headline", "badge", "analysis", "reasons", "nextSteps"],
            },
          },
        });

        const data = JSON.parse(response.text);
        setInsight(data);
      } catch (err) {
        console.error("Gemini Error:", err);
        setError("生成解读失败，请稍后再试。");
      } finally {
        setLoading(false);
      }
    }

    generateInsight();
  }, [answers, metrics]);

  const handleShare = async () => {
    if (!insight) return;
    
    const shareText = `${insight.headline}\n\n${insight.badge}\n\n${insight.analysis}\n\n来自：AI 投放助手`;
    
    try {
      if (navigator.share) {
        await navigator.share({
          title: '投放周报解读',
          text: shareText,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
        setIsShared(true);
        setTimeout(() => setIsShared(false), 2000);
      }
    } catch (err) {
      console.error('Share failed:', err);
    }
  };

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
          <AlertCircle size={32} className="text-red-500" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">生成失败</h3>
        <p className="text-white/40 mb-8 text-sm leading-relaxed">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="flex items-center gap-2 px-8 py-4 bg-white text-black rounded-2xl font-bold active:scale-95 transition-all"
        >
          <RefreshCcw size={18} />
          重试一下
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col px-8 pt-4 overflow-y-auto scrollbar-hide">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-brand/20 flex items-center justify-center">
              <Sparkles size={14} className="text-brand" />
            </div>
            <span className="text-[10px] font-bold text-brand tracking-[2px] uppercase">AI Insight Engine</span>
          </div>
          
          {!loading && insight && (
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/60 hover:text-white transition-colors"
            >
              {isShared ? <Check size={14} className="text-green-400" /> : <Share2 size={14} />}
              <span className="text-[10px] font-bold">{isShared ? '已复制' : '分享报告'}</span>
            </button>
          )}
        </div>

        <div className="min-h-[80px]">
          {loading ? (
            <div className="space-y-3">
              <div className="h-8 bg-white/5 rounded-lg animate-pulse w-[85%]" />
              <div className="h-8 bg-white/5 rounded-lg animate-pulse w-[60%]" />
            </div>
          ) : (
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[28px] font-bold text-white leading-[1.1] tracking-tight"
            >
              {insight?.headline}
            </motion.h2>
          )}
        </div>
      </div>

      <div className="relative bg-white/5 border border-white/10 rounded-3xl p-6 mb-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-brand" />
        
        {loading ? (
          <div className="space-y-4">
            <div className="w-24 h-6 bg-white/5 rounded-full animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-white/5 rounded-md animate-pulse" />
              <div className="h-4 bg-white/5 rounded-md animate-pulse" />
              <div className="h-4 bg-white/5 rounded-md animate-pulse w-[80%]" />
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold text-brand bg-brand/10 rounded-full px-3 py-1 mb-4 border border-brand/20">
              {insight?.badge}
            </div>
            <p className="text-[15px] text-white/80 leading-[1.7] font-medium">
              {insight?.analysis}
            </p>
          </motion.div>
        )}
      </div>

      {!loading && insight && (
        <div className="space-y-4 pb-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
            <button
              onClick={() => setIsAccOpen(!isAccOpen)}
              className="w-full p-6 flex items-center justify-between text-[14px] font-bold text-white group"
            >
              <span className="text-white/60 group-hover:text-white transition-colors">为什么给出这个建议？</span>
              <div className={cn(
                "w-6 h-6 rounded-full bg-white/5 flex items-center justify-center transition-transform duration-500",
                isAccOpen && "rotate-180 bg-brand/20 text-brand"
              )}>
                <ChevronDown size={16} />
              </div>
            </button>
            <AnimatePresence>
              {isAccOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-2 border-t border-white/5">
                    <ul className="space-y-4">
                      {insight.reasons.map((reason, i) => (
                        <motion.li 
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex gap-3 text-[13px] text-white/60 leading-[1.6]"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-brand shrink-0 mt-1.5" />
                          {reason}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-2">
            <div className="text-[10px] font-bold text-white/20 tracking-[2px] uppercase mb-4">Next Steps</div>
            <div className="grid gap-3">
              {insight.nextSteps.map((step, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + (i * 0.1) }}
                  className="w-full p-5 rounded-2xl bg-white text-black flex items-center justify-between gap-4 text-left active:scale-[0.98] transition-all group"
                >
                  <span className="text-[14px] font-bold leading-tight">{step}</span>
                  <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                    <ChevronRight size={18} />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
