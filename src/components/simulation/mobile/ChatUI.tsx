import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function ChatUI({ sender, message }: { sender: string; message: string }) {
  const [visible, setVisible] = useState('');

  useEffect(() => {
    setVisible('');
    let i = 0;
    const timer = window.setInterval(() => {
      i += 1;
      setVisible(message.slice(0, i));
      if (i >= message.length) {
        window.clearInterval(timer);
      }
    }, 18);
    return () => window.clearInterval(timer);
  }, [message]);

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto rounded-[28px] border border-green-500/40 bg-[#0a1813] overflow-hidden shadow-2xl">
      <div className="h-12 px-3 bg-[#123427] border-b border-green-500/25 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-green-500/25" />
        <div>
          <p className="text-sm text-green-100 font-semibold">{sender}</p>
          <p className="text-[11px] text-green-200/70">typing...</p>
        </div>
      </div>
      <div className="p-3 bg-[#0b231b]">
        <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#1d5a45] border border-green-400/30 px-3 py-2">
          <p className="text-sm text-green-50 leading-relaxed">{visible}</p>
        </div>
      </div>
    </motion.div>
  );
}
