import { motion } from 'motion/react';
import { AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import type { SimulationChoice } from '../../../simulations/types';

export default function ChoiceUI({
  choices,
  onSelect,
  disabled,
}: {
  choices: SimulationChoice[];
  onSelect: (choice: SimulationChoice) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {choices.map((choice) => (
        <motion.button
          key={choice.id}
          whileHover={!disabled ? { y: -2 } : {}}
          whileTap={!disabled ? { scale: 0.99 } : {}}
          onClick={() => onSelect(choice)}
          disabled={disabled}
          className={`rounded-2xl border p-4 text-left transition disabled:opacity-60 relative overflow-hidden ${
            choice.isSafe
              ? 'border-green-500/40 bg-gradient-to-br from-green-500/14 to-emerald-500/8 hover:from-green-500/18 hover:to-emerald-500/12'
              : 'border-red-500/40 bg-gradient-to-br from-red-500/14 to-orange-500/8 hover:from-red-500/18 hover:to-orange-500/12'
          }`}
        >
          <div className="absolute top-0 right-0 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-bl-lg border-l border-b border-white/10 bg-black/20 text-slate-200/85">
            {choice.isSafe ? 'Safer Path' : 'Risk Path'}
          </div>

          <div className="flex items-start gap-2">
            {choice.isSafe ? <ShieldCheck className="w-4 h-4 text-green-300 mt-0.5" /> : <AlertTriangle className="w-4 h-4 text-red-300 mt-0.5" />}
            <div>
              <p className="font-semibold text-white">{choice.label}</p>
              <p className="text-xs mt-1 text-slate-300">{choice.isSafe ? 'Defensive action' : 'High-risk action'}</p>
              <p className={`text-xs mt-2 ${choice.isSafe ? 'text-green-200/90' : 'text-red-200/90'}`}>
                What happens next: {choice.consequence}
              </p>

              <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-black/20 px-2 py-1 text-[11px] text-slate-200">
                <Zap className="w-3.5 h-3.5" />
                <span className="font-semibold">XP Impact:</span>
                <span className={choice.xpDelta >= 0 ? 'text-green-300 font-bold' : 'text-red-300 font-bold'}>
                  {choice.xpDelta >= 0 ? `+${choice.xpDelta}` : choice.xpDelta}
                </span>
              </div>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
