import { UserAnswers } from "../types";
import { LOYALTY_OPTIONS } from "../constants";
import { useState } from "react";
import { Plus, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface Question2Props {
  answers: UserAnswers;
  setAnswers: (answers: UserAnswers) => void;
  onNext: () => void;
}

export default function Question2({ answers, setAnswers, onNext }: Question2Props) {
  const [showNote, setShowNote] = useState(!!answers.loyaltyNote);

  const handleSelect = (id: typeof answers.loyalty) => {
    setAnswers({ ...answers, loyalty: id });
  };

  return (
    <div className="flex-1 flex flex-col px-8 pt-4">
      <div className="mb-8">
        <div className="text-[10px] font-bold text-brand tracking-[2px] uppercase mb-2">Survey / Step 02</div>
        <h2 className="text-[28px] font-bold text-white leading-[1.1] tracking-tight">
          这一周，你更常<br />
          <span className="text-white/40">看到哪种情况？</span>
        </h2>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        {LOYALTY_OPTIONS.map((opt, i) => (
          <motion.button
            key={opt.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleSelect(opt.id as any)}
            className={cn(
              "relative flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group",
              answers.loyalty === opt.id
                ? "bg-brand/10 border-brand shadow-[0_0_20px_rgba(0,122,255,0.1)]"
                : "bg-white/5 border-white/5 hover:border-white/10"
            )}
          >
            <span className={cn(
              "text-[14px] font-bold transition-colors max-w-[80%]",
              answers.loyalty === opt.id ? "text-white" : "text-white/40 group-hover:text-white/60"
            )}>
              {opt.label}
            </span>
            
            <div className={cn(
              "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0",
              answers.loyalty === opt.id ? "border-brand bg-brand" : "border-white/10"
            )}>
              {answers.loyalty === opt.id && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="relative">
        <button
          onClick={() => setShowNote(!showNote)}
          className={cn(
            "flex items-center gap-2 text-[12px] font-bold transition-all",
            showNote ? "text-brand" : "text-white/20 hover:text-white/40"
          )}
        >
          <div className={cn(
            "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
            showNote ? "bg-brand/10" : "bg-white/5"
          )}>
            <Plus size={14} className={cn("transition-transform duration-300", showNote && "rotate-45")} />
          </div>
          补充实际情况
        </button>

        <AnimatePresence>
          {showNote && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 12 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="relative">
                <textarea
                  value={answers.loyaltyNote}
                  onChange={(e) => setAnswers({ ...answers, loyaltyNote: e.target.value })}
                  placeholder="比如：有的品类老客多..."
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-[14px] text-white placeholder:text-white/10 h-[100px] outline-none focus:border-brand/30 transition-colors resize-none"
                />
                <div className="absolute right-4 bottom-4 text-white/5">
                  <MessageSquare size={16} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-auto pb-8">
        <button
          disabled={!answers.loyalty}
          onClick={onNext}
          className={cn(
            "w-full h-[64px] rounded-2xl text-[15px] font-bold tracking-tight transition-all duration-500 flex items-center justify-center gap-2",
            answers.loyalty
              ? "bg-white text-black shadow-[0_20px_40px_rgba(255,255,255,0.1)] active:scale-[0.98]"
              : "bg-white/5 text-white/10 cursor-not-allowed"
          )}
        >
          生成本周解读
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function ChevronRight({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
