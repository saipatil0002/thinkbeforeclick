import type { UserData } from '../types';
import SimulationPlayer from '../components/simulation/SimulationPlayer';

export default function CyberAttackSimulationPage({
  user,
  initialSimulationId,
  onExit,
  onAwardXp,
}: {
  user: UserData;
  initialSimulationId?: string;
  onExit: () => void;
  onAwardXp: (xpGain: number) => Promise<void>;
}) {
  return (
    <SimulationPlayer
      onExit={onExit}
      onAwardXp={onAwardXp}
      initialSimulationId={initialSimulationId}
      key={`${user.email}-${initialSimulationId ?? 'default'}`}
    />
  );
}