import { motion } from 'motion/react';
import { Phone, PhoneOff, ShieldAlert } from 'lucide-react';

export default function CallUI({ caller }: { caller: string }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="max-w-sm mx-auto rounded-[28px] border border-amber-500/40 bg-gradient-to-b from-[#1f1306] to-[#130c06] overflow-hidden shadow-2xl">
      <div className="p-6 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border border-amber-400/35 grid place-items-center mb-3">
          <ShieldAlert className="w-7 h-7 text-amber-300" />
        </div>
        <p className="text-xs text-amber-200/80 uppercase tracking-[0.15em]">Incoming Call</p>
        <h4 className="text-xl text-amber-100 font-bold mt-1">{caller}</h4>
        <p className="text-xs text-amber-200/70 mt-1 animate-pulse">Ringing...</p>
      </div>
      <div className="px-5 pb-6 flex justify-center gap-6">
        <button type="button" disabled className="w-14 h-14 rounded-full bg-green-600/30 border border-green-500/40 grid place-items-center">
          <Phone className="w-6 h-6 text-green-300" />
        </button>
        <button type="button" disabled className="w-14 h-14 rounded-full bg-red-600/30 border border-red-500/40 grid place-items-center">
          <PhoneOff className="w-6 h-6 text-red-300" />
        </button>
      </div>
    </motion.div>
  );
}
