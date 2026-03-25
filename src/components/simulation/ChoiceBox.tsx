import { motion } from 'motion/react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import type { SimulationChoice } from '../../simulations/types';

export default function ChoiceBox({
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
          whileHover={!disabled ? { y: -2, scale: 1.01 } : {}}
          whileTap={!disabled ? { scale: 0.99 } : {}}
          onClick={() => onSelect(choice)}
          disabled={disabled}
          className={`rounded-xl border p-4 text-left transition ${
            choice.isSafe
              ? 'border-green-500/40 bg-green-500/10 hover:bg-green-500/15'
              : 'border-red-500/40 bg-red-500/10 hover:bg-red-500/15'
          } disabled:opacity-60 disabled:cursor-not-allowed`}
        >
          <div className="flex items-start gap-3">
            {choice.isSafe ? (
              <ShieldCheck className="w-5 h-5 text-green-300 mt-0.5" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-red-300 mt-0.5" />
            )}
            <div>
              <p className="font-semibold text-white">{choice.label}</p>
              <p className="text-xs mt-1 text-slate-300">{choice.isSafe ? 'Safer response' : 'Risky response'}</p>
              <p className={`text-xs mt-2 ${choice.isSafe ? 'text-green-200/90' : 'text-red-200/90'}`}>
                What happens next: {choice.consequence}
              </p>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}