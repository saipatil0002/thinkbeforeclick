import { MessageSquareMore, Signal, Wifi, BatteryFull } from 'lucide-react';
import { motion } from 'motion/react';

export default function SMSUI({ sender, message }: { sender: string; message: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto rounded-[28px] border border-slate-500/30 bg-slate-900/70 overflow-hidden shadow-2xl">
      <div className="h-8 px-3 border-b border-white/10 flex items-center justify-between text-[10px] text-slate-300">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <Signal className="w-3 h-3" />
          <Wifi className="w-3 h-3" />
          <BatteryFull className="w-3 h-3" />
        </div>
      </div>
      <div className="px-3 py-3 border-b border-white/10 bg-slate-800/70 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-blue-500/30 grid place-items-center">
          <MessageSquareMore className="w-4 h-4 text-blue-200" />
        </div>
        <div>
          <p className="text-xs text-slate-400">Messages</p>
          <p className="text-sm text-white font-semibold">{sender}</p>
        </div>
      </div>
      <div className="p-3 bg-[#0e121f]">
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-[#1f3b67] border border-blue-400/30 px-3 py-2">
          <p className="text-sm text-blue-50 leading-relaxed">{message}</p>
        </div>
      </div>
    </motion.div>
  );
}
