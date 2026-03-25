import { motion } from 'motion/react';
import { AlertTriangle, Bell, PhoneCall, MessageCircle, IndianRupee, ShieldCheck, ShieldX } from 'lucide-react';

export type SceneKind = 'notification' | 'call' | 'chat' | 'action' | 'loss' | 'success' | 'warning';

export interface StoryScene {
  id: string;
  kind: SceneKind;
  title: string;
  body: string;
  amount?: string;
  actor?: string;
}

export default function SceneRenderer({ scene }: { scene: StoryScene }) {
  const commonCard = 'rounded-2xl border border-cyan-300/15 bg-[#111a34]/70 backdrop-blur-md p-4 text-white';

  if (scene.kind === 'call') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex items-center justify-center">
        <div className={`${commonCard} w-full text-center`}>
          <div className="relative mx-auto w-16 h-16 mb-4">
            <motion.div animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }} transition={{ duration: 1.3, repeat: Infinity }} className="absolute inset-0 rounded-full bg-cyan-400/40" />
            <div className="relative w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-300/30 flex items-center justify-center mx-auto">
              <PhoneCall className="w-7 h-7 text-cyan-300" />
            </div>
          </div>
          <p className="text-sm uppercase tracking-wider text-cyan-200">Incoming Call</p>
          <h3 className="mt-1 text-xl font-bold">{scene.actor || 'Unknown Caller'}</h3>
          <p className="mt-3 text-sm text-slate-200">{scene.body}</p>
        </div>
      </motion.div>
    );
  }

  if (scene.kind === 'chat') {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="h-full flex items-end">
        <div className="w-full space-y-2">
          <div className="rounded-2xl rounded-bl-sm bg-slate-700/70 border border-slate-400/20 p-3 text-sm text-slate-100 max-w-[86%]">
            <div className="flex items-center gap-2 mb-1 text-cyan-200 text-xs"><MessageCircle className="w-3.5 h-3.5" /> {scene.actor || 'Scammer'}</div>
            {scene.body}
          </div>
        </div>
      </motion.div>
    );
  }

  if (scene.kind === 'loss') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex items-center justify-center">
        <div className="w-full rounded-2xl border border-red-400/25 bg-red-600/12 p-4 text-center text-red-100">
          <ShieldX className="w-9 h-9 mx-auto mb-2 text-red-300" />
          <h3 className="text-lg font-black">Fraud Successful</h3>
          <p className="mt-1 text-sm">{scene.body}</p>
          {scene.amount && (
            <p className="mt-3 inline-flex items-center gap-1 text-2xl font-black text-red-300">
              <IndianRupee className="w-5 h-5" />{scene.amount}
            </p>
          )}
        </div>
      </motion.div>
    );
  }

  if (scene.kind === 'success') {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex items-center justify-center">
        <div className="w-full rounded-2xl border border-emerald-400/25 bg-emerald-500/12 p-4 text-center text-emerald-100">
          <ShieldCheck className="w-9 h-9 mx-auto mb-2 text-emerald-300" />
          <h3 className="text-lg font-black">Great Decision</h3>
          <p className="mt-1 text-sm">{scene.body}</p>
          <p className="mt-3 text-sm font-bold text-emerald-200">CyberScore +80</p>
        </div>
      </motion.div>
    );
  }

  if (scene.kind === 'warning') {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex items-center justify-center">
        <div className="w-full rounded-2xl border border-amber-400/25 bg-amber-500/12 p-4 text-center text-amber-100">
          <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-amber-300" />
          <h3 className="text-lg font-black">Final Warning</h3>
          <p className="mt-1 text-sm">{scene.body}</p>
        </div>
      </motion.div>
    );
  }

  if (scene.kind === 'action') {
    return (
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="h-full flex items-center justify-center">
        <div className={`${commonCard} w-full`}>
          <h3 className="text-base font-bold mb-2">{scene.title}</h3>
          <p className="text-sm text-slate-200">{scene.body}</p>
          <motion.button whileTap={{ scale: 0.96 }} className="mt-4 w-full rounded-xl bg-cyan-500/20 border border-cyan-300/30 py-2.5 text-sm font-bold text-cyan-200">
            {scene.amount ? `Approve ${scene.amount}` : 'Continue'}
          </motion.button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="h-full flex items-start pt-6">
      <div className={`${commonCard} w-full`}>
        <div className="inline-flex items-center gap-2 text-xs text-cyan-200 mb-2"><Bell className="w-3.5 h-3.5" /> Notification</div>
        <h3 className="text-base font-bold">{scene.title}</h3>
        <p className="mt-1 text-sm text-slate-200">{scene.body}</p>
        {scene.amount && (
          <p className="mt-3 text-red-300 font-bold inline-flex items-center gap-1">
            <IndianRupee className="w-4 h-4" />{scene.amount}
          </p>
        )}
      </div>
    </motion.div>
  );
}
