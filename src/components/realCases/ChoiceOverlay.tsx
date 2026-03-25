import { motion, AnimatePresence } from 'motion/react';

export interface ChoiceOption {
  id: string;
  label: string;
  isSafe: boolean;
}

interface ChoiceOverlayProps {
  visible: boolean;
  prompt: string;
  options: ChoiceOption[];
  onSelect: (option: ChoiceOption) => void;
}

export default function ChoiceOverlay({ visible, prompt, options, onSelect }: ChoiceOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-30 bg-black/55 backdrop-blur-[2px] flex items-end"
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="w-full rounded-t-2xl border-t border-cyan-300/20 bg-[#0A0E1E] p-4"
          >
            <p className="text-sm font-semibold text-cyan-200 mb-3">{prompt}</p>
            <div className="grid grid-cols-2 gap-3">
              {options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => onSelect(option)}
                  className={`rounded-xl px-3 py-2.5 text-sm font-bold border transition-all ${
                    option.isSafe
                      ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                      : 'border-red-400/40 bg-red-500/15 text-red-200 hover:bg-red-500/25'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
