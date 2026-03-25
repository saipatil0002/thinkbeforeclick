import { useCallback, useRef } from 'react';

function playTone(freq: number, duration = 0.12) {
  if (typeof window === 'undefined') return;
  const AudioCtx = (window as any).AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.value = 0.03;

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export default function useStorySounds() {
  const lastRingAt = useRef(0);

  const playNotification = useCallback(() => playTone(960, 0.08), []);
  const playAlert = useCallback(() => playTone(220, 0.18), []);
  const playSuccess = useCallback(() => playTone(660, 0.12), []);
  const playRing = useCallback(() => {
    const now = Date.now();
    if (now - lastRingAt.current < 500) return;
    lastRingAt.current = now;
    playTone(420, 0.14);
  }, []);

  return { playNotification, playAlert, playSuccess, playRing };
}
