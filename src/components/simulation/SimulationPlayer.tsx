import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, PlayCircle, Shield, Volume2, XCircle } from 'lucide-react';
import { SIMULATIONS } from '../../simulations/simulationData';
import type { DecisionLog, SimulationChoice, SimulationDefinition } from '../../simulations/types';
import ChoiceUI from './mobile/ChoiceUI';
import ResultUI from './mobile/ResultUI';
import StepRenderer from './StepRenderer';

function playTone(kind: 'notification' | 'call') {
  if (typeof window === 'undefined') return;
  const audioCtx = new window.AudioContext();
  const now = audioCtx.currentTime;

  const tone = (freq: number, start: number, duration: number) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.08, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  };

  if (kind === 'call') {
    tone(680, now, 0.16);
    tone(880, now + 0.2, 0.16);
  } else {
    tone(920, now, 0.12);
  }
}

export default function SimulationPlayer({
  onExit,
  onAwardXp,
  initialSimulationId,
}: {
  onExit: () => void;
  onAwardXp: (xpGain: number) => Promise<void>;
  initialSimulationId?: string;
}) {
  const defaultSimulationId = SIMULATIONS[0]?.id ?? '';
  const [selectedId, setSelectedId] = useState<string>(initialSimulationId && SIMULATIONS.some((s) => s.id === initialSimulationId) ? initialSimulationId : defaultSimulationId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [decisions, setDecisions] = useState<DecisionLog[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [xpEarned, setXpEarned] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [awarded, setAwarded] = useState(false);

  const simulation = useMemo<SimulationDefinition | undefined>(
    () => SIMULATIONS.find((s) => s.id === selectedId),
    [selectedId]
  );

  const currentStep = simulation?.steps[stepIndex];
  const progress = simulation ? ((stepIndex + 1) / simulation.steps.length) * 100 : 0;
  const isFinished = Boolean(simulation && stepIndex >= simulation.steps.length);
  const isInstagramLoginStep = Boolean(currentStep?.kind === 'website' && currentStep.websiteTemplate === 'instagram-login');
  const canContinueStep = Boolean(isPlaying && !isFinished && currentStep && !currentStep.choices && !isInstagramLoginStep);
  const safeCount = decisions.filter((d) => d.isSafe).length;
  const riskCount = decisions.length - safeCount;

  useEffect(() => {
    const incomingId = initialSimulationId && SIMULATIONS.some((s) => s.id === initialSimulationId)
      ? initialSimulationId
      : defaultSimulationId;
    setSelectedId(incomingId);
    setIsPlaying(Boolean(incomingId));
    setStepIndex(0);
    setDecisions([]);
    setFeedback(null);
    setXpEarned(0);
    setAwarded(false);
  }, [initialSimulationId, defaultSimulationId]);

  useEffect(() => {
    if (!currentStep || !isPlaying) return;

    if (currentStep.kind === 'call') playTone('call');
    if (currentStep.kind === 'message') playTone('notification');
  }, [currentStep, isPlaying]);

  useEffect(() => {
    if (!currentStep?.timerSeconds) {
      setTimeLeft(null);
      return;
    }

    setTimeLeft(currentStep.timerSeconds);
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null) return prev;
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [currentStep?.id, currentStep?.timerSeconds]);

  useEffect(() => {
    if (!currentStep || !isPlaying) return;
    if (!currentStep.choices || timeLeft !== 0) return;

    const autoChoice = currentStep.choices.find((c) => c.id === currentStep.autoChoiceId) || currentStep.choices[0];
    if (autoChoice) {
      handleChoice(autoChoice, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, currentStep?.id, isPlaying]);

  useEffect(() => {
    if (!isFinished || !simulation || awarded) return;
    const baseXp = Math.max(0, simulation.rewardXp + xpEarned);
    setAwarded(true);
    void onAwardXp(baseXp);
  }, [isFinished, simulation, xpEarned, awarded, onAwardXp]);

  const startSimulation = () => {
    setIsPlaying(true);
    setStepIndex(0);
    setDecisions([]);
    setFeedback(null);
    setXpEarned(0);
    setAwarded(false);
  };

  const nextStep = () => {
    setFeedback(null);
    setStepIndex((prev) => prev + 1);
  };

  const nextDecisionStep = () => {
    if (!simulation) {
      nextStep();
      return;
    }

    const current = stepIndex;
    const nextChoiceIndex = simulation.steps.findIndex((step, idx) => idx > current && Boolean(step.choices));

    if (nextChoiceIndex >= 0) {
      setFeedback(null);
      setStepIndex(nextChoiceIndex);
      return;
    }

    nextStep();
  };

  const jumpToStep = (stepId?: string) => {
    if (!simulation || !stepId) {
      nextStep();
      return;
    }
    const idx = simulation.steps.findIndex((step) => step.id === stepId);
    if (idx >= 0) {
      setFeedback(null);
      setStepIndex(idx);
    } else {
      nextStep();
    }
  };

  const handleChoice = (choice: SimulationChoice, isAuto = false) => {
    if (!currentStep) return;

    setDecisions((prev) => [
      ...prev,
      {
        stepId: currentStep.id,
        choiceId: choice.id,
        isSafe: choice.isSafe,
        consequence: isAuto ? `${choice.consequence} (Auto-selected due to time pressure)` : choice.consequence,
      },
    ]);
    setXpEarned((prev) => prev + choice.xpDelta);
    setFeedback(isAuto ? `${choice.consequence} Time expired.` : choice.consequence);

    window.setTimeout(() => jumpToStep(choice.nextStepId), 1100);
  };

  const handleInstagramCredentialSubmit = () => {
    window.setTimeout(() => nextStep(), 200);
  };

  if (!simulation) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        <p>No simulation data available.</p>
      </div>
    );
  }

  return (
    <div className={`relative z-20 min-h-screen w-full ${isInstagramLoginStep ? 'bg-white p-0 text-slate-900' : 'bg-gradient-to-br from-[#050A18] via-[#0A1530] to-[#0D1E3E] p-4 md:p-8 text-white'}`}>
      <div className={isInstagramLoginStep ? 'w-full' : 'max-w-6xl mx-auto'}>
        {!isInstagramLoginStep && (
          <div className="rounded-2xl border border-cyan-400/20 bg-white/5 backdrop-blur-xl p-4 md:p-5 mb-5">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-cyan-200">Cyber Attack Simulation Lab</h1>
                <p className="text-slate-300 text-sm">Learn by making choices under realistic pressure.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-2 text-cyan-200 text-sm">
                <Volume2 className="w-4 h-4" />
                Live cues enabled
              </div>
            </div>

            {isPlaying && !isFinished && (
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5 text-slate-300">
                  <span>Progress</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-900/80 border border-cyan-400/20 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.25 }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {!isPlaying && !isFinished && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SIMULATIONS.map((sim) => (
              <button
                key={sim.id}
                onClick={() => setSelectedId(sim.id)}
                className={`rounded-2xl border p-5 text-left transition ${
                  selectedId === sim.id
                    ? 'border-cyan-400 bg-cyan-500/10'
                    : 'border-white/10 bg-white/5 hover:border-cyan-500/45'
                }`}
              >
                <p className="text-cyan-300 text-xs uppercase tracking-wide">{sim.attackType}</p>
                <h3 className="text-xl font-bold mt-1 mb-1">{sim.name}</h3>
                <p className="text-sm text-slate-300">{sim.description}</p>
                <p className="mt-3 text-xs text-slate-400">Reward: {sim.rewardXp} XP</p>
              </button>
            ))}
          </div>
        )}

        {!isPlaying && !isFinished && (
          <div className="mt-5 flex gap-3">
            <button
              onClick={startSimulation}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 font-bold inline-flex items-center gap-2"
            >
              <PlayCircle className="w-5 h-5" />
              Start Selected Simulation
            </button>
            <button
              onClick={onExit}
              className="px-6 py-3 rounded-xl border border-white/15 bg-black/20 font-semibold"
            >
              Back
            </button>
          </div>
        )}

        {isPlaying && !isFinished && currentStep && (
          <AnimatePresence mode="wait">
            <div className={isInstagramLoginStep ? 'w-full' : ''}>
              {!isInstagramLoginStep && (
                <div className="mb-3 text-xs text-cyan-200/80 uppercase tracking-[0.18em]">
                  {simulation.name} | Step {stepIndex + 1} of {simulation.steps.length}
                </div>
              )}

              {!isInstagramLoginStep && (
                <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-cyan-200/80">Threat Type</p>
                    <p className="text-sm font-semibold text-cyan-100 mt-0.5">{simulation.attackType}</p>
                  </div>
                  <div className="rounded-xl border border-green-500/25 bg-green-500/10 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-green-200/80">Safe Moves</p>
                    <p className="text-sm font-semibold text-green-100 mt-0.5">{safeCount}</p>
                  </div>
                  <div className="rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-red-200/80">Risk Moves</p>
                    <p className="text-sm font-semibold text-red-100 mt-0.5">{riskCount}</p>
                  </div>
                </div>
              )}

              <StepRenderer
                step={currentStep}
                timeLeft={currentStep.choices ? timeLeft : null}
                onInstagramCredentialSubmit={isInstagramLoginStep ? handleInstagramCredentialSubmit : undefined}
              />

              {currentStep.choices && (
                <div className="mt-4">
                  <ChoiceUI choices={currentStep.choices} onSelect={(choice) => handleChoice(choice)} disabled={Boolean(feedback)} />
                </div>
              )}

              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 rounded-xl border p-3 text-sm ${
                    feedback.toLowerCase().includes('blocked') || feedback.toLowerCase().includes('protected') || feedback.toLowerCase().includes('safe')
                      ? 'border-green-500/40 bg-green-500/10 text-green-200'
                      : 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {feedback.toLowerCase().includes('blocked') || feedback.toLowerCase().includes('protected') || feedback.toLowerCase().includes('safe') ? (
                      <CheckCircle2 className="w-4 h-4 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 mt-0.5" />
                    )}
                    <div>
                      <p>{feedback}</p>
                      <p className="text-xs mt-1 opacity-90 inline-flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5" />
                        Security posture updated for this scenario.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {canContinueStep && (
                <div className="mt-4 sticky bottom-3 z-20">
                  <div className="rounded-xl border border-cyan-400/25 bg-[#061225]/90 backdrop-blur-md p-3 flex items-center justify-between gap-3">
                    <p className="text-sm text-cyan-100">{currentStep.kind === 'result' ? 'Decision summary ready. Finish simulation.' : 'Context noted. Move to next decision.'}</p>
                    <button
                      onClick={currentStep.kind === 'result' ? nextStep : nextDecisionStep}
                      className="px-5 py-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 font-semibold hover:bg-cyan-500/30"
                    >
                      {currentStep.kind === 'result' ? 'Finish Simulation' : 'Show Decision Options'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </AnimatePresence>
        )}

        {isFinished && (
          <ResultUI
            simulation={simulation}
            decisions={decisions}
            xpEarned={Math.max(0, simulation.rewardXp + xpEarned)}
            onReplay={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            onExit={onExit}
          />
        )}
      </div>
    </div>
  );
}