import { motion } from 'motion/react';
import { AlertTriangle, Shield, Wallet } from 'lucide-react';
import type { DecisionLog, SimulationDefinition } from '../../../simulations/types';

export default function ResultUI({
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
  const safeDecisions = decisions.filter((d) => d.isSafe).length;
  const riskDecisions = decisions.length - safeDecisions;
  const likelyLoss = Math.max(0, riskDecisions * 5000);
  const safetyRatio = decisions.length ? Math.round((safeDecisions / decisions.length) * 100) : 0;
  const rating = safetyRatio >= 85 ? 'Elite Defender' : safetyRatio >= 65 ? 'Strong Defender' : safetyRatio >= 45 ? 'Needs Practice' : 'High Risk';

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-cyan-400/30 bg-white/10 backdrop-blur-xl p-5">
      <h3 className="text-2xl font-bold text-cyan-100 mb-2">Simulation Outcome</h3>
      <p className="text-slate-300 mb-5">{simulation.name} completed. Here is what happened based on your choices.</p>

      <div className="mb-4 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-cyan-100">
          Overall Rating: <span className="font-bold">{rating}</span>
        </p>
        <p className="text-sm text-cyan-200/90">
          Safety Index: <span className="font-bold">{safetyRatio}%</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        <div className="rounded-xl border border-green-500/35 bg-green-500/10 p-4">
          <p className="text-xs text-green-200 uppercase tracking-wide">Safe Decisions</p>
          <p className="text-2xl font-bold text-green-100 mt-1">{safeDecisions}</p>
        </div>
        <div className="rounded-xl border border-red-500/35 bg-red-500/10 p-4">
          <p className="text-xs text-red-200 uppercase tracking-wide">Risky Decisions</p>
          <p className="text-2xl font-bold text-red-100 mt-1">{riskDecisions}</p>
        </div>
        <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-4">
          <p className="text-xs text-cyan-200 uppercase tracking-wide">XP Earned</p>
          <p className="text-2xl font-bold text-cyan-100 mt-1">+{xpEarned}</p>
        </div>
      </div>

      {likelyLoss > 0 ? (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 mb-4 flex items-start gap-3">
          <Wallet className="w-5 h-5 text-red-300 mt-0.5" />
          <div>
            <p className="font-semibold text-red-100">Likely Consequence: Money Deducted</p>
            <p className="text-sm text-red-200/90">Estimated financial impact in this simulation: Rs {likelyLoss.toLocaleString()}.</p>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-green-500/40 bg-green-500/10 p-4 mb-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-green-300 mt-0.5" />
          <div>
            <p className="font-semibold text-green-100">Account Protected</p>
            <p className="text-sm text-green-200/90">You avoided the trap and kept your credentials and money safe.</p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-white/15 bg-black/25 p-4 mb-5">
        <p className="font-semibold text-white mb-2 inline-flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-300" /> Decision Debrief</p>
        <ul className="space-y-2 text-sm text-slate-200">
          {decisions.map((decision, idx) => (
            <li key={`${decision.stepId}-${decision.choiceId}-${idx}`} className="rounded-lg border border-white/10 bg-white/5 p-2.5">
              {decision.consequence}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-blue-400/25 bg-blue-500/10 p-4 mb-5">
        <p className="text-sm font-semibold text-blue-100 mb-2">Tactical Improvement Plan</p>
        <ul className="text-xs text-blue-100/90 space-y-1.5">
          <li>Verify sender/domain independently before clicking links.</li>
          <li>Use official app or bookmarked URL for any account action.</li>
          <li>Report suspicious attempts quickly to reduce victim spread.</li>
        </ul>
      </div>

      <div className="flex gap-3">
        <button onClick={onReplay} className="px-4 py-2.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-200 font-semibold">Replay</button>
        <button onClick={onExit} className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold">Back to Dashboard</button>
      </div>
    </motion.div>
  );
}
