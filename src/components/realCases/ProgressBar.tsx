import { motion } from 'motion/react';

interface ProgressBarProps {
  total: number;
  current: number;
  sceneKey: number;
  durationMs: number;
  paused: boolean;
}

export default function ProgressBar({ total, current, sceneKey, durationMs, paused }: ProgressBarProps) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: total }).map((_, index) => {
        const isPast = index < current;
        const isCurrent = index === current;

        return (
          <div key={index} className="h-1.5 flex-1 rounded-full bg-white/20 overflow-hidden">
            {isPast && <div className="h-full w-full bg-cyan-300" />}
            {isCurrent && (
              <motion.div
                key={`${sceneKey}-${index}`}
                className="h-full bg-cyan-300"
                initial={{ width: paused ? '40%' : '0%' }}
                animate={{ width: paused ? '40%' : '100%' }}
                transition={{ duration: paused ? 0 : durationMs / 1000, ease: 'linear' }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
