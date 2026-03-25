import { motion } from 'motion/react';
import { CreditCard, IndianRupee, QrCode } from 'lucide-react';

export default function PaymentUI({ payee, amount, detail }: { payee: string; amount?: number; detail: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="max-w-sm mx-auto rounded-[24px] border border-purple-500/35 bg-[#130f25] overflow-hidden shadow-2xl">
      <div className="px-4 py-3 border-b border-purple-400/20 bg-[#1a1533] flex items-center justify-between">
        <p className="text-sm text-purple-200 font-semibold">UPI Payment</p>
        <QrCode className="w-4 h-4 text-purple-300" />
      </div>
      <div className="p-4">
        <p className="text-xs text-purple-200/80 mb-1">To</p>
        <p className="text-base text-purple-100 font-semibold">{payee}</p>
        <p className="text-xs text-purple-200/80 mt-3">Note</p>
        <p className="text-sm text-purple-100">{detail}</p>

        <div className="mt-4 rounded-lg bg-black/25 border border-purple-300/20 px-3 py-2 flex items-center justify-between">
          <span className="text-purple-200 text-sm">Amount</span>
          <span className="text-2xl text-purple-100 font-bold inline-flex items-center gap-1">
            <IndianRupee className="w-5 h-5" />
            {(amount ?? 0).toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <button type="button" disabled className="h-10 rounded-lg border border-red-400/35 bg-red-500/10 text-red-200 text-sm">Reject</button>
          <button type="button" disabled className="h-10 rounded-lg border border-green-400/35 bg-green-500/10 text-green-200 text-sm inline-flex items-center justify-center gap-2">
            <CreditCard className="w-4 h-4" />
            Approve
          </button>
        </div>
      </div>
    </motion.div>
  );
}
