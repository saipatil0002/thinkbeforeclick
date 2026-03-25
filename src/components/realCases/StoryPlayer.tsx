import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCcw, BookOpen, X } from 'lucide-react';
import PhoneMockup from './PhoneMockup';
import ProgressBar from './ProgressBar';
import SceneRenderer, { type StoryScene } from './SceneRenderer';
import ChoiceOverlay, { type ChoiceOption } from './ChoiceOverlay';
import useStorySounds from './useStorySounds';

export interface StoryCaseData {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  summary: string;
  introScenes: StoryScene[];
  choicePrompt: string;
  choiceOptions: ChoiceOption[];
  safeEndingScenes: StoryScene[];
  riskyEndingScenes: StoryScene[];
  learnMoreUrl: string;
}

interface StoryPlayerProps {
  story: StoryCaseData;
  onClose: () => void;
}

const SCENE_DURATION = 2800;

export default function StoryPlayer({ story, onClose }: StoryPlayerProps) {
  const [index, setIndex] = useState(0);
  const [sceneKey, setSceneKey] = useState(0);
  const [selectedOutcome, setSelectedOutcome] = useState<'safe' | 'risky' | null>(null);
  const [isEnded, setIsEnded] = useState(false);

  const { playAlert, playNotification, playRing, playSuccess } = useStorySounds();

  const endingScenes = selectedOutcome === null
    ? []
    : selectedOutcome === 'safe'
      ? story.safeEndingScenes
      : story.riskyEndingScenes;

  const scenes = useMemo(
    () => [...story.introScenes, ...endingScenes],
    [story.introScenes, endingScenes],
  );

  const waitingForChoice = selectedOutcome === null && index === story.introScenes.length - 1;
  const currentScene = scenes[Math.min(index, scenes.length - 1)];

  const progressSegments = story.introScenes.length + Math.max(story.safeEndingScenes.length, story.riskyEndingScenes.length);
  const progressIndex = Math.min(index, progressSegments - 1);

  useEffect(() => {
    if (!currentScene) return;
    if (currentScene.kind === 'notification' || currentScene.kind === 'chat' || currentScene.kind === 'action') {
      playNotification();
    }
    if (currentScene.kind === 'call') {
      playRing();
    }
    if (currentScene.kind === 'loss' || currentScene.kind === 'warning') {
      playAlert();
    }
    if (currentScene.kind === 'success') {
      playSuccess();
    }
  }, [currentScene, playAlert, playNotification, playRing, playSuccess]);

  useEffect(() => {
    if (isEnded || waitingForChoice || !currentScene) return;

    const isLastScene = index >= scenes.length - 1;
    if (isLastScene) {
      const finishTimer = window.setTimeout(() => setIsEnded(true), SCENE_DURATION);
      return () => window.clearTimeout(finishTimer);
    }

    const timer = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
      setSceneKey((prev) => prev + 1);
    }, SCENE_DURATION);

    return () => window.clearTimeout(timer);
  }, [currentScene, index, isEnded, scenes.length, waitingForChoice]);

  const handleChoice = (option: ChoiceOption) => {
    setSelectedOutcome(option.isSafe ? 'safe' : 'risky');
    setIndex((prev) => prev + 1);
    setSceneKey((prev) => prev + 1);
  };

  const handleReplay = () => {
    setIndex(0);
    setSceneKey(0);
    setSelectedOutcome(null);
    setIsEnded(false);
  };

  return (
    <div className="fixed inset-0 z-[80] bg-[#070d21] flex flex-col">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,217,255,0.18),transparent_35%),radial-gradient(circle_at_80%_80%,rgba(37,99,235,0.18),transparent_35%)] pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-3 border-b border-cyan-300/15 bg-black/20 backdrop-blur-sm">
        <div>
          <p className="text-white text-sm font-bold">{story.title}</p>
          <p className="text-cyan-200/80 text-xs">Interactive Story Mode • {story.difficulty}</p>
        </div>
        <button onClick={onClose} className="rounded-lg border border-cyan-300/20 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/10 inline-flex items-center gap-1">
          <X className="w-3.5 h-3.5" /> Exit
        </button>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center px-4 py-5">
        <div className="w-full max-w-[420px]">
          <ProgressBar
            total={progressSegments}
            current={progressIndex}
            sceneKey={sceneKey}
            durationMs={SCENE_DURATION}
            paused={waitingForChoice || isEnded}
          />

          <div className="mt-3 relative">
            <PhoneMockup>
              <AnimatePresence mode="wait">
                {!isEnded && currentScene ? (
                  <motion.div
                    key={currentScene.id + '-' + sceneKey}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="h-[560px]"
                  >
                    <SceneRenderer scene={currentScene} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="story-end"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-[560px] flex items-center justify-center"
                  >
                    <div className="w-full rounded-2xl border border-cyan-300/15 bg-[#111a34]/70 p-5 text-white text-center">
                      <h3 className="text-xl font-black">Story Complete</h3>
                      <p className="mt-2 text-sm text-slate-200">
                        {selectedOutcome === 'safe'
                          ? 'You made the safe decision and prevented fraud.'
                          : 'Fraud succeeded in this simulation. Learn and stay alert.'}
                      </p>
                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <button
                          onClick={handleReplay}
                          className="rounded-xl border border-cyan-300/20 bg-cyan-500/10 py-2.5 text-sm font-semibold text-cyan-200 inline-flex items-center justify-center gap-2"
                        >
                          <RotateCcw className="w-4 h-4" /> Replay
                        </button>
                        <a
                          href={story.learnMoreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xl border border-blue-300/20 bg-blue-500/10 py-2.5 text-sm font-semibold text-blue-200 inline-flex items-center justify-center gap-2"
                        >
                          <BookOpen className="w-4 h-4" /> Learn More
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <ChoiceOverlay
                visible={waitingForChoice && !isEnded}
                prompt={story.choicePrompt}
                options={story.choiceOptions}
                onSelect={handleChoice}
              />
            </PhoneMockup>
          </div>
        </div>
      </div>
    </div>
  );
}
