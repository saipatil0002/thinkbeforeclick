import { motion } from 'motion/react';
import { Award, Shield, TriangleAlert } from 'lucide-react';
import type { DecisionLog, SimulationDefinition } from '../../simulations/types';

export default function ResultScreen({
  simulation,
  decisions,
  xpEarned,
  onReplay,
  onExit,
}: {
  simulation: SimulationDefinition;
  decisions: DecisionLog[];
  xpEarned: number;
  onReplay: () => void;
  onExit: () => void;
}) {
  const safeCount = decisions.filter((d) => d.isSafe).length;
  const total = decisions.length || 1;
  const score = Math.round((safeCount / total) * 100);
  const verdict = score >= 80 ? 'Threat Neutralized' : score >= 50 ? 'Partial Risk Exposure' : 'High Risk Exposure';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-cyan-400/30 bg-white/10 backdrop-blur-xl p-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4">
          <p className="text-sm text-cyan-200">Simulation</p>
          <p className="text-xl font-bold text-cyan-100 mt-1">{simulation.name}</p>
        </div>
        <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-4">
          <p className="text-sm text-purple-200">CyberScore</p>
          <p className="text-xl font-bold text-purple-100 mt-1">+{Math.max(0, xpEarned)} XP</p>
        </div>
        <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4">
          <p className="text-sm text-green-200">Safety Score</p>
          <p className="text-xl font-bold text-green-100 mt-1">{score}%</p>
        </div>
      </div>

      <div className="rounded-xl border border-white/15 bg-slate-900/50 p-4 mb-5">
        <div className="flex items-center gap-2 mb-2">
          {score >= 80 ? <Shield className="w-5 h-5 text-green-300" /> : <TriangleAlert className="w-5 h-5 text-amber-300" />}
          <p className="font-semibold text-white">Final Result: {verdict}</p>
        </div>
        <ul className="space-y-2 text-sm text-slate-200">
          {decisions.map((decision, idx) => (
            <li key={`${decision.stepId}-${decision.choiceId}-${idx}`} className="rounded-lg border border-white/10 bg-black/20 p-3">
              {decision.isSafe ? 'SAFE' : 'RISKY'}: {decision.consequence}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={onReplay}
          className="px-5 py-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-200 font-semibold hover:bg-cyan-500/20"
        >
          Replay Simulation
        </button>
        <button
          onClick={onExit}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold inline-flex items-center gap-2"
        >
          <Award className="w-4 h-4" />
          Back to Dashboard
        </button>
      </div>
    </motion.div>
  );
}