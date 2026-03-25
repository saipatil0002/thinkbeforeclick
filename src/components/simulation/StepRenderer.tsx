import { motion } from 'motion/react';
import {
  AlertCircle,
  Clock3,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import type { SimulationStep } from '../../simulations/types';
import SMSUI from './mobile/SMSUI';
import CallUI from './mobile/CallUI';
import ChatUI from './mobile/ChatUI';
import PaymentUI from './mobile/PaymentUI';
import InstagramLoginUI from './mobile/InstagramLoginUI';

export default function StepRenderer({
  step,
  timeLeft,
  onInstagramCredentialSubmit,
}: {
  step: SimulationStep;
  timeLeft: number | null;
  onInstagramCredentialSubmit?: () => void;
}) {
  const isInstagramLoginStep = step.kind === 'website' && step.websiteTemplate === 'instagram-login';

  if (isInstagramLoginStep) {
    return (
      <motion.div
        key={step.id}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.28 }}
        className="w-full"
      >
        <InstagramLoginUI domain={step.domain} onCredentialSubmit={onInstagramCredentialSubmit} />
      </motion.div>
    );
  }

  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.28 }}
      className="rounded-2xl border border-cyan-400/25 bg-white/5 backdrop-blur-xl p-5 md:p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <h3 className="text-xl md:text-2xl font-bold text-cyan-200">{step.title}</h3>
          <p className="text-slate-300 mt-1">{step.content}</p>
        </div>
        {timeLeft !== null && (
          <div
            className={`shrink-0 rounded-xl border px-3 py-2 flex items-center gap-2 ${
              timeLeft <= 4 ? 'border-red-500/60 bg-red-500/20 text-red-200' : 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200'
            }`}
          >
            <Clock3 className="w-4 h-4" />
            <span className="font-bold text-sm">{timeLeft}s</span>
          </div>
        )}
      </div>

      {step.kind === 'message' &&
        (step.channel === 'whatsapp' ? (
          <ChatUI sender={step.from || 'Unknown Contact'} message={step.content} />
        ) : (
          <SMSUI sender={step.from || 'Unknown Sender'} message={step.content} />
        ))}

      {step.kind === 'call' && <CallUI caller={step.from || 'Unknown Caller'} />}

      {step.kind === 'website' &&
        (step.websiteTemplate === 'instagram-login' ? (
          <InstagramLoginUI domain={step.domain} onCredentialSubmit={onInstagramCredentialSubmit} />
        ) : (
          <div className="rounded-xl border border-red-500/35 bg-[#250B14] p-4">
            <div className="flex items-center gap-2 text-red-300 text-sm mb-3">
              <Globe className="w-4 h-4" />
              Browser Session
            </div>
            <div className="rounded-lg bg-[#101523] border border-red-400/20 overflow-hidden">
              <div className="h-9 px-3 border-b border-red-400/20 bg-black/25 flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                <div className="ml-3 px-2 py-1 rounded bg-black/35 text-xs text-red-200 border border-red-500/25">
                  {step.domain || 'unknown-domain.example'}
                </div>
              </div>
              <div className="p-4">
                <p className="text-red-100 mb-3">{step.content}</p>
                <div className="space-y-2">
                  <div className="h-9 rounded bg-white/5 border border-white/10" />
                  <div className="h-9 rounded bg-white/5 border border-white/10" />
                  <div className="h-9 rounded bg-white/5 border border-white/10" />
                </div>
              </div>
            </div>
            {step.subtext && <p className="text-xs text-red-200/85 mt-3">{step.subtext}</p>}
          </div>
        ))}

      {step.kind === 'payment' && <PaymentUI payee={step.from || 'Unknown Payee'} amount={step.amount} detail={step.content} />}

      {step.kind === 'choice' && (
        <div className="rounded-xl border border-cyan-500/35 bg-[#0D1A33] p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-cyan-300 mt-0.5" />
          <div>
            <p className="font-semibold text-cyan-100">Decision Required</p>
            <p className="text-sm text-cyan-200/85">Choose carefully. Your action changes the outcome.</p>
          </div>
        </div>
      )}

      {step.kind === 'result' && (
        <div className="rounded-xl border border-slate-400/30 bg-slate-500/10 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-slate-300 mt-0.5" />
          <div>
            <p className="font-semibold text-slate-100">Scenario Insight</p>
            <p className="text-sm text-slate-200/85">{step.content}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
