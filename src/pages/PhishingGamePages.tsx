import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Mail, Lock, User, CreditCard, Key, Shield, AlertTriangle, Send, XCircle, AlertCircle, Info, Phone,
  IndianRupee, Smartphone,
  ArrowRight, CheckCircle2, Award
} from 'lucide-react';
import type { StolenData } from '../types';

type UpiChoice = 'approve' | 'reject' | 'verify';

/* ═══════════════════════════════════════════════════════════
   UPI SCAM SCENARIO
   ═══════════════════════════════════════════════════════════ */
export function UpiScenario({ onChoice }: { onChoice: (c: UpiChoice) => void }) {
  const [callState, setCallState] = useState<'incoming' | 'received' | 'declined'>('incoming');

  return (
    <div className="min-h-screen text-white p-6 font-sans flex items-center justify-center relative z-10">
      <div className="max-w-6xl w-full grid lg:grid-cols-3 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-[#131929] rounded-3xl border border-[#4F8EF7]/10 overflow-hidden"
        >
          <div className="p-4 border-b border-[#4F8EF7]/10 flex items-center justify-between bg-[#131929]/80">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-400" />
              <span className="font-bold">Live Call: Bank Support</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 animate-pulse">Urgent</span>
          </div>

          <div className="p-8 space-y-6">
            {callState === 'incoming' && (
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5">
                <p className="text-amber-300 text-sm font-bold mb-2">DECISION 1: RECEIVE OR DECLINE</p>
                <p className="text-gray-200 leading-relaxed mb-4">
                  Unknown caller claims to be "Bank Fraud Team" and creates urgency.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setCallState('received')}
                    className="px-4 py-2 rounded-xl bg-green-600/20 border border-green-500/40 text-green-300 font-semibold"
                  >
                    Receive Call
                  </button>
                  <button
                    onClick={() => setCallState('declined')}
                    className="px-4 py-2 rounded-xl bg-red-600/20 border border-red-500/40 text-red-300 font-semibold"
                  >
                    Not Receive / Decline
                  </button>
                </div>
              </div>
            )}

            {callState === 'received' && (
              <>
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5">
                  <p className="text-amber-300 text-sm font-bold mb-2">DECISION 2 CONTEXT</p>
                  <p className="text-gray-200 leading-relaxed">
                    "Sir, your account has suspicious UPI activity. To stop unauthorized debits, we are sending a
                    verification collect request. Approve it now within 60 seconds, otherwise your account will be blocked."
                  </p>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
                  <p className="text-purple-300 text-sm font-bold mb-2">DECISION 2: APPROVE OR REJECT REQUEST</p>
                  <div className="bg-[#0A0E1A] border border-white/10 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">From</p>
                      <p className="font-semibold">helpdesk-refund@upi</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400">Amount</p>
                      <p className="text-xl font-bold text-red-400 inline-flex items-center gap-1"><IndianRupee className="w-4 h-4" />24,999</p>
                    </div>
                  </div>
                </div>
              </>
            )}

            {callState === 'declined' && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5">
                <p className="text-green-300 text-sm font-bold mb-2">GOOD MOVE: CALL DECLINED</p>
                <p className="text-gray-200 leading-relaxed mb-4">
                  You avoided real-time pressure. Next step: verify using official bank app/helpline.
                </p>
                <button
                  onClick={() => onChoice('verify')}
                  className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 font-semibold"
                >
                  Continue Safely
                </button>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div className="bg-[#131929] p-8 rounded-3xl border border-[#4F8EF7]/10 space-y-6">
            <h3 className="text-2xl font-bold">What will you do?</h3>
            {callState === 'incoming' && (
              <div className="rounded-2xl bg-[#0A0E1A]/60 border border-[#4F8EF7]/10 p-5">
                <p className="text-gray-300 text-sm">First choose whether to receive the suspicious call or decline it.</p>
              </div>
            )}

            {callState === 'received' && (
              <div className="space-y-4">
                <button onClick={() => onChoice('approve')} className="w-full text-left p-5 rounded-2xl bg-red-500/10 border border-red-500/30 hover:bg-red-500/15 transition">
                  <p className="font-bold text-red-300">Approve Request</p>
                  <p className="text-xs text-gray-400 mt-1">What happens: money is deducted and scam succeeds.</p>
                </button>
                <button onClick={() => onChoice('reject')} className="w-full text-left p-5 rounded-2xl bg-green-500/10 border border-green-500/30 hover:bg-green-500/15 transition">
                  <p className="font-bold text-green-300">Reject Request</p>
                  <p className="text-xs text-gray-400 mt-1">What happens: payment blocked immediately.</p>
                </button>
                <button onClick={() => onChoice('verify')} className="w-full text-left p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/15 transition">
                  <p className="font-bold text-cyan-300">Disconnect & Verify Officially</p>
                  <p className="text-xs text-gray-400 mt-1">What happens: safest route, no debit from this scam.</p>
                </button>
              </div>
            )}

            {callState === 'declined' && (
              <div className="rounded-2xl bg-green-500/10 border border-green-500/30 p-5">
                <p className="text-green-300 font-semibold">You declined the call. Scam pressure is cut off.</p>
                <p className="text-xs text-gray-400 mt-2">Proceed to safe verification on the left panel.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function UpiPaymentScreen({ onSubmit }: { onSubmit: (pin: string) => void }) {
  const [pin, setPin] = useState('');

  return (
    <div className="min-h-screen bg-[#eef2f7] text-gray-900 font-sans flex items-center justify-center p-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
        <div className="p-5 bg-gradient-to-r from-purple-700 to-indigo-700 text-white">
          <p className="text-xs uppercase tracking-[0.2em] opacity-80">UPI Collect Request</p>
          <h2 className="text-2xl font-bold mt-1">Approve Payment</h2>
        </div>

        <div className="p-6 space-y-5">
          <div className="rounded-2xl bg-purple-50 border border-purple-200 p-4">
            <p className="text-xs text-purple-700 font-semibold">Payee</p>
            <p className="font-bold text-purple-900">helpdesk-refund@upi</p>
            <p className="text-xs text-purple-700 mt-3">Amount</p>
            <p className="text-3xl font-black text-red-600 inline-flex items-center"><IndianRupee className="w-6 h-6" />24,999</p>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Enter UPI PIN</label>
            <div className="relative mt-2">
              <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={pin}
                maxLength={6}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
                className="w-full border border-gray-300 rounded-xl py-3.5 pl-12 pr-4 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none"
                placeholder="••••••"
              />
            </div>
          </div>

          <button
            onClick={() => onSubmit(pin)}
            className="w-full bg-red-600 hover:bg-red-500 text-white py-4 rounded-xl font-bold"
          >
            Approve & Pay
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export function UpiHackedReveal({ pin, onNext }: { pin: string; onNext: () => void }) {
  return (
    <div className="min-h-screen bg-red-950/95 text-white font-mono p-6 flex items-center justify-center relative z-10">
      <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-2xl w-full bg-black/50 border-2 border-red-500 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-3 text-red-400">
          <AlertTriangle className="w-8 h-8 animate-pulse" />
          <h2 className="text-3xl font-bold">UPI FRAUD SUCCESSFUL</h2>
        </div>
        <div className="bg-red-500/10 border border-red-500/25 rounded-xl p-4 text-sm space-y-2">
          <p>UPI PIN captured: <span className="text-white font-bold">{pin || '******'}</span></p>
          <p>Debit initiated: <span className="text-white font-bold">Rs 24,999</span></p>
          <p>Status: <span className="text-green-400 font-bold">TRANSFER COMPLETE</span></p>
        </div>
        <button onClick={onNext} className="w-full bg-red-600 hover:bg-red-500 py-3 rounded-xl font-bold">
          Show Me What I Missed
        </button>
      </motion.div>
    </div>
  );
}

export function UpiLessonScreen({ compromised, onNext }: { compromised: boolean; onNext: () => void }) {
  const lessons = [
    'UPI collect request means money leaves your account when approved.',
    'No bank support agent will ask you to approve payment requests for verification.',
    'Urgency + fear (account blocked in 60 seconds) is a social engineering tactic.',
    'Always disconnect and call official bank helpline from app/card/website.',
  ];

  return (
    <div className="min-h-screen text-white p-8 font-sans relative z-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold">UPI Scam <span className="text-cyan-400">Debrief</span></h1>
        <div className={`rounded-2xl border p-4 ${compromised ? 'bg-red-500/10 border-red-500/30' : 'bg-green-500/10 border-green-500/30'}`}>
          <p className={`font-bold ${compromised ? 'text-red-300' : 'text-green-300'}`}>
            {compromised ? 'You approved a fraudulent request and lost money in this simulation.' : 'You safely blocked the scam attempt.'}
          </p>
        </div>
        <div className="space-y-3">
          {lessons.map((item, idx) => (
            <div key={idx} className="bg-[#131929] border border-[#4F8EF7]/10 p-5 rounded-2xl text-gray-300">
              {item}
            </div>
          ))}
        </div>
        <button onClick={onNext} className="w-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] py-4 rounded-2xl font-bold text-xl">
          Continue
        </button>
      </div>
    </div>
  );
}

export function UpiCompletionScreen({ compromised, onFinish }: { compromised: boolean; onFinish: () => void }) {
  const xp = compromised ? 40 : 120;
  return (
    <div className="min-h-screen text-white flex items-center justify-center p-6 font-sans relative z-10">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md w-full text-center space-y-8">
        <div className="w-28 h-28 bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] rounded-full mx-auto flex items-center justify-center">
          <Award className="w-14 h-14 text-white" />
        </div>
        <h1 className="text-4xl font-bold">UPI Simulation Complete</h1>
        <p className="text-gray-400">{compromised ? 'You got trapped this time, but now you know the pattern.' : 'Great defensive choices. You blocked the fraud attempt.'}</p>
        <div className="bg-[#131929] border border-[#4F8EF7]/10 p-6 rounded-3xl">
          <p className="text-3xl font-bold text-[#4F8EF7]">+{xp}</p>
          <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">XP Earned</p>
        </div>
        <button onClick={onFinish} className="w-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] py-5 rounded-2xl font-bold text-xl">
          Back to Dashboard
        </button>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   EMAIL SCENARIO
   ═══════════════════════════════════════════════════════════ */
export function EmailScenario({ onChoice }: { onChoice: (c: 'click' | 'ignore' | 'report') => void }) {
  return (
    <div className="min-h-screen text-white p-6 font-sans flex items-center justify-center relative z-10">
      <div className="max-w-6xl w-full grid lg:grid-cols-3 gap-8">
        {/* Email */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-[#131929] rounded-3xl border border-[#4F8EF7]/10 overflow-hidden flex flex-col"
        >
          <div className="p-4 border-b border-[#4F8EF7]/10 flex items-center justify-between bg-[#131929]/80">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <span className="font-bold">Inbox</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-500">Unread</span>
            </div>
          </div>

          <div className="p-8 space-y-8 flex-1">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#4F8EF7] flex items-center justify-center font-bold text-lg">GB</div>
                <div>
                  <h3 className="font-bold text-lg">GlobalBank Security Team</h3>
                  <p className="text-sm text-gray-400">security-alert@globalbank-secure.com</p>
                </div>
              </div>
              <p className="text-sm text-gray-500">Today, 3:42 PM</p>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-500" />
                URGENT: Verify Your Account Within 24 Hours
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>Dear Valued Customer,</p>
                <p>
                  We have detected <span className="text-red-400 font-bold underline decoration-red-400/30">suspicious activity</span> on your GlobalBank account. For your protection, we need you to verify your identity immediately.
                </p>
                <div className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-red-400 font-bold">
                    <AlertCircle className="w-5 h-5" />
                    Action Required Within 24 Hours
                  </div>
                  <p className="text-sm">
                    Your account has been temporarily locked due to unusual login attempts from <span className="font-bold">Lagos, Nigeria</span>.
                    If you do not verify your identity, your account will be permanently suspended.
                  </p>
                </div>
                <p className="font-bold text-white">Recent Activity:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-400">
                  <li>Login attempt from IP: 192.168.1.45</li>
                  <li>Device: Unknown Android Device</li>
                  <li>Location: Lagos, Nigeria</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Choices */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
          <div className="bg-[#131929] p-8 rounded-3xl border border-[#4F8EF7]/10 space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-2">What will you do?</h3>
              <p className="text-sm text-gray-400">Choose your response carefully. Each decision has different consequences.</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  choice: 'click' as const,
                  icon: Send,
                  title: 'Click Link',
                  desc: 'Verify account immediately',
                  risk: 'High Risk',
                  color: '#f97316',
                  dot: '#ef4444',
                  outcome: 'What happens next: you move to fake login and risk credential theft.',
                },
                {
                  choice: 'ignore' as const,
                  icon: XCircle,
                  title: 'Ignore Email',
                  desc: 'Delete and take no action',
                  risk: 'Medium Risk',
                  color: '#eab308',
                  dot: '#eab308',
                  outcome: 'What happens next: no immediate compromise, but scam remains unreported.',
                },
                {
                  choice: 'report' as const,
                  icon: Shield,
                  title: 'Report Phishing',
                  desc: 'Report & verify with bank',
                  risk: 'Safe Choice',
                  color: '#22c55e',
                  dot: '#22c55e',
                  outcome: 'What happens next: account stays safe and threat can be blocked.',
                },
              ].map((item) => (
                <button
                  key={item.choice}
                  onClick={() => onChoice(item.choice)}
                  className="w-full text-left p-6 rounded-2xl bg-[#0A0E1A]/60 border border-[#4F8EF7]/8 hover:border-[#4F8EF7]/25 transition-all group"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${item.color}20` }}>
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-[#00D4FF] transition-colors">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.dot }} />
                    <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: item.dot }}>{item.risk}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{item.outcome}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-[#4F8EF7]/8 border border-[#4F8EF7]/15 p-6 rounded-3xl flex gap-4">
            <Info className="w-6 h-6 text-[#4F8EF7] shrink-0" />
            <div>
              <h4 className="font-bold text-sm mb-1">Safety Tip</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Legitimate banks never ask you to verify your identity via a link in an email. Always go to the official website directly.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function CyberCellReportPage({ onSubmit }: { onSubmit: () => void }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [fraudLink, setFraudLink] = useState('ig-appeal-center.help/login');
  const [details, setDetails] = useState('Received phishing email asking me to verify account and enter credentials on a suspicious website.');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');

  const canSubmit = fullName.trim().length > 2 && email.trim().includes('@') && fraudLink.trim().length > 5;
  const completionSteps = [fullName.trim().length > 2, email.trim().includes('@'), fraudLink.trim().length > 5, details.trim().length > 20];
  const completionPercent = Math.round((completionSteps.filter(Boolean).length / completionSteps.length) * 100);

  const handleSubmit = () => {
    if (!canSubmit) return;
    const ts = Date.now().toString().slice(-6);
    setComplaintId(`NCRP-PH-${ts}`);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc] text-[#1f2937] font-sans py-8 px-4 md:px-8 relative z-20">
      <div className="max-w-6xl mx-auto border border-[#d7dee9] rounded-2xl overflow-hidden bg-white shadow-[0_20px_40px_-30px_rgba(15,23,42,0.35)]">
        <div className="bg-[#0f2f6b] text-white px-5 py-4 border-b border-[#0a2555]">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-blue-100/80">Government Cyber Crime Portal Simulation</p>
              <h2 className="text-xl md:text-2xl font-bold mt-1">National Cyber Crime Reporting Portal</h2>
              <p className="text-blue-100/80 text-sm mt-1">File your phishing complaint with URL evidence and incident details.</p>
            </div>
            <div className="hidden md:block text-right">
              <p className="text-[10px] uppercase tracking-widest text-blue-100/70">Complaint Completion</p>
              <p className="text-2xl font-black">{completionPercent}%</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-white/20 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPercent}%` }}
              transition={{ duration: 0.35 }}
              className="h-full bg-gradient-to-r from-cyan-300 to-blue-300"
            />
          </div>
        </div>

        <div className="px-5 md:px-8 py-6 md:py-8 grid lg:grid-cols-[1fr_300px] gap-6">
          <div className="space-y-6">
            <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3">
              <p className="text-sm text-amber-800">
                Fill out this complaint form to report the phishing domain and trigger official investigation workflow.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Complainant Name</label>
                <input
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  className="mt-1 w-full h-11 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Email Address</label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="mt-1 w-full h-11 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Fraudulent URL / Domain</label>
              <input
                value={fraudLink}
                onChange={(event) => setFraudLink(event.target.value)}
                className="mt-1 w-full h-11 rounded-lg border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                placeholder="example-phishing-domain.com"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Incident Details</label>
              <textarea
                value={details}
                onChange={(event) => setDetails(event.target.value)}
                rows={5}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
                placeholder="Describe what happened"
              />
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 text-sm text-slate-600">
              Complaint Type: <span className="font-semibold text-slate-800">Online Financial Fraud - Phishing</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
              <p className="text-xs text-slate-500">Simulation step: complaint is considered filed only after clicking Submit Report.</p>
              <button
                disabled={!canSubmit}
                onClick={handleSubmit}
                className="h-11 px-6 rounded-lg bg-[#0f2f6b] text-white text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#123b84]"
              >
                Submit Report
              </button>
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">Live Validation</p>
              <div className="mt-3 space-y-2">
                {[
                  { ok: completionSteps[0], text: 'Name provided' },
                  { ok: completionSteps[1], text: 'Valid email entered' },
                  { ok: completionSteps[2], text: 'Phishing URL attached' },
                  { ok: completionSteps[3], text: 'Incident detail added' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className={`w-4 h-4 ${item.ok ? 'text-green-600' : 'text-slate-300'}`} />
                    <span className={item.ok ? 'text-slate-700' : 'text-slate-500'}>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <p className="text-sm font-semibold text-blue-900">Why this matters</p>
              <p className="text-xs text-blue-800 mt-1">
                Reporting helps block phishing domains quickly and prevents more users from getting trapped.
              </p>
            </div>
          </aside>

          <AnimatePresence>
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                className="lg:col-span-2 rounded-2xl border border-green-200 bg-green-50 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-green-700 font-semibold">Complaint Registered</p>
                    <h3 className="text-xl font-bold text-green-900 mt-1">Report submitted successfully</h3>
                    <p className="text-sm text-green-800 mt-1">Reference ID: <span className="font-bold">{complaintId}</span></p>
                  </div>
                  <div className="rounded-lg border border-green-300 bg-white px-3 py-2 text-sm text-green-800">
                    Status: Forwarded to Cyber Cell
                  </div>
                </div>

                <div className="mt-4 grid md:grid-cols-3 gap-3 text-sm">
                  <div className="rounded-lg border border-green-200 bg-white px-3 py-2">
                    <p className="text-green-700 font-semibold">Step 1</p>
                    <p className="text-slate-700 text-xs mt-1">Domain added to monitoring watchlist</p>
                  </div>
                  <div className="rounded-lg border border-green-200 bg-white px-3 py-2">
                    <p className="text-green-700 font-semibold">Step 2</p>
                    <p className="text-slate-700 text-xs mt-1">Complaint routed to jurisdiction team</p>
                  </div>
                  <div className="rounded-lg border border-green-200 bg-white px-3 py-2">
                    <p className="text-green-700 font-semibold">Step 3</p>
                    <p className="text-slate-700 text-xs mt-1">Advisory sent to prevent repeat attacks</p>
                  </div>
                </div>

                <div className="mt-5 flex justify-end">
                  <button
                    onClick={onSubmit}
                    className="h-11 px-6 rounded-lg bg-green-700 text-white text-sm font-semibold hover:bg-green-600 inline-flex items-center gap-2"
                  >
                    Continue Simulation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-4 text-center text-xs text-slate-500">
        This is a training simulation of cybercrime reporting workflow.
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FAKE BANK LOGIN
   ═══════════════════════════════════════════════════════════ */
export function FakeBankLogin({ onNext }: { onNext: (d: Partial<StolenData>) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-[#eaf0f8] text-gray-900 font-sans flex flex-col relative z-20">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold">GB</div>
            <span className="text-2xl font-bold text-blue-900 tracking-tight">GlobalBank</span>
          </div>
          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-gray-600">
            <a href="#" className="hover:text-blue-700">Personal</a>
            <a href="#" className="hover:text-blue-700">Business</a>
            <a href="#" className="hover:text-blue-700">Loans</a>
            <a href="#" className="hover:text-blue-700">Support</a>
          </nav>
          <div className="flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
            <Shield className="w-3.5 h-3.5" />
            SSL Secured
          </div>
        </div>
      </header>

      <main className="flex-1 py-10 px-4 md:px-8 relative z-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 items-start">
          <section
            className="lg:col-span-2 rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-6"
            style={{ background: '#ffffff' }}
          >
            <div>
              <p className="text-xs font-bold text-blue-700 uppercase tracking-[0.16em]">Online Banking</p>
              <h1 className="text-3xl font-bold text-gray-900 mt-2">Welcome Back</h1>
              <p className="text-sm text-gray-700 mt-2">Access your accounts, cards, and payments securely.</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-gray-800">256-bit encrypted session</p>
                  <p className="text-xs text-gray-700">Your login is protected with advanced transport encryption.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-gray-800">Fraud monitoring enabled</p>
                  <p className="text-xs text-gray-700">We monitor unusual activity on every sign-in attempt.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-sm text-gray-800">24/7 secure access</p>
                  <p className="text-xs text-gray-700">Bank anywhere with real-time account alerts.</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <p className="text-xs text-blue-800 font-semibold">Need help signing in?</p>
              <p className="text-xs text-blue-700 mt-1">Call +1 (800) 555-0142 or visit the branch helpdesk.</p>
            </div>
          </section>

          <motion.section
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="lg:col-span-3 rounded-2xl border border-gray-200 p-6 md:p-10 shadow-lg"
            style={{ background: '#ffffff' }}
          >
            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Sign In to GlobalBank</h2>
              <p className="text-gray-700 text-sm">Enter your credentials to continue to your secure dashboard.</p>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-[0.12em]">Customer ID / Username</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    placeholder="Enter Customer ID or username"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-[0.12em]">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border border-gray-300 rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm">
                <label className="inline-flex items-center gap-2 text-gray-600">
                  <input type="checkbox" className="accent-blue-700" />
                  Keep me signed in
                </label>
                <a href="#" className="text-blue-700 hover:text-blue-900 font-semibold">Forgot password?</a>
              </div>

              <button
                onClick={() => onNext({ username, password })}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-700/20 transition-all"
              >
                Continue to Secure Verification
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 grid sm:grid-cols-3 gap-3 text-xs text-gray-700">
              <div className="flex items-center gap-2"><Lock className="w-4 h-4" /> Protected Login</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4" /> Device Security</div>
              <div className="flex items-center gap-2"><CreditCard className="w-4 h-4" /> Card Controls</div>
            </div>
          </motion.section>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 px-8 text-center text-xs text-gray-500">
        <p>© 2026 GlobalBank Financial Services. Member FDIC. Equal Housing Lender.</p>
      </footer>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   FAKE BANK CARD
   ═══════════════════════════════════════════════════════════ */
export function FakeBankCard({ onNext }: { onNext: (d: Partial<StolenData>) => void }) {
  const [cardholderName, setCardholderName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [atmPin, setAtmPin] = useState('');

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(.{4})/g, '$1 ').trim();
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  return (
    <div className="min-h-screen bg-[#eef2f7] text-gray-900 font-sans flex flex-col">
      <header className="bg-white border-b border-gray-200 py-4 px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold">GB</div>
          <span className="text-2xl font-bold text-blue-900 tracking-tight">GlobalBank</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500"><Lock className="w-4 h-4" /> Secure Verification</div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4 md:p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl w-full bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="grid md:grid-cols-5">
            <aside className="md:col-span-2 bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white p-6 md:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-blue-200">Verified Checkout</p>
                  <h3 className="text-xl font-bold mt-1">Card Security Step</h3>
                </div>
                <Shield className="w-6 h-6 text-blue-200" />
              </div>
              <div className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-sm">
                <p className="text-[11px] text-blue-100 mb-3 uppercase tracking-wider">Debit Card Preview</p>
                <p className="text-lg font-semibold tracking-[0.22em] mb-4">{cardNumber || '0000 0000 0000 0000'}</p>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-blue-200 uppercase">Cardholder</p>
                    <p className="text-sm font-semibold uppercase tracking-wide">{cardholderName || 'Your Name'}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-blue-200 uppercase">Expires</p>
                    <p className="text-sm font-semibold">{expiryDate || 'MM/YY'}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-blue-100/90 leading-relaxed">
                To remove the temporary account lock, please confirm your linked card details exactly as printed on your bank card.
              </p>
            </aside>

            <section className="md:col-span-3 p-6 md:p-8 lg:p-10">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">Card Verification Form</h2>
                <p className="text-sm text-gray-500">Enter complete card details to continue to your account dashboard.</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Cardholder Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={cardholderName}
                      onChange={(e) => setCardholderName(e.target.value)}
                      className="w-full border border-gray-300 bg-white rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      placeholder="Enter name as on card"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="w-full border border-gray-300 bg-white rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      placeholder="0000 0000 0000 0000"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">Expiry Date</label>
                    <input
                      type="text"
                      maxLength={5}
                      value={expiryDate}
                      onChange={(e) => setExpiryDate(formatExpiry(e.target.value))}
                      className="w-full border border-gray-300 bg-white rounded-xl py-3.5 px-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                      placeholder="MM/YY"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">CVV</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="password"
                        maxLength={3}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        className="w-full border border-gray-300 bg-white rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        placeholder="123"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">ATM PIN</label>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="password"
                        maxLength={4}
                        value={atmPin}
                        onChange={(e) => setAtmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        className="w-full border border-gray-300 bg-white rounded-xl py-3.5 pl-12 pr-4 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        placeholder="0000"
                      />
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                  For security verification, all fields are required to proceed.
                </div>

                <button
                  onClick={() => onNext({ cardholderName, cardNumber, expiryDate, cvv, atmPin })}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl font-bold text-base md:text-lg transition-all"
                >
                  Verify & Unlock Account
                </button>
              </div>
            </section>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HACKED REVEAL
   ═══════════════════════════════════════════════════════════ */
export function HackedReveal({ data, onNext }: { data: StolenData; onNext: () => void }) {
  const [showTransfer, setShowTransfer] = useState(false);
  const [transferComplete, setTransferComplete] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowTransfer(true), 2000);
    const t2 = setTimeout(() => setTransferComplete(true), 5000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="min-h-screen bg-red-950/95 text-white font-mono p-6 flex flex-col items-center justify-center overflow-hidden relative z-10">
      <motion.div initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-600/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-8 relative z-10">
        <motion.div initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-black/60 border-2 border-red-500 p-8 rounded-3xl space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.3)]">
          <div className="flex items-center gap-3 text-red-500 mb-4">
            <AlertTriangle className="w-8 h-8 animate-pulse" />
            <h2 className="text-2xl font-bold uppercase tracking-tighter">System Compromised</h2>
          </div>
          <div className="space-y-4 text-sm">
            <p className="text-red-400 font-bold">[!] DATA EXFILTRATED SUCCESSFULLY</p>
            <div className="space-y-2 bg-red-500/10 p-4 rounded-xl border border-red-500/20">
              <p><span className="text-gray-500">Username:</span> <span className="text-white">{data.username || '********'}</span></p>
              <p><span className="text-gray-500">Password:</span> <span className="text-white">{data.password || '********'}</span></p>
              <p><span className="text-gray-500">Cardholder:</span> <span className="text-white">{data.cardholderName || '********'}</span></p>
              <p><span className="text-gray-500">Card:</span> <span className="text-white">{data.cardNumber || '**** **** **** ****'}</span></p>
              <p><span className="text-gray-500">Expiry:</span> <span className="text-white">{data.expiryDate || '**/**'}</span></p>
              <p><span className="text-gray-500">CVV:</span> <span className="text-white">{data.cvv || '***'}</span></p>
              <p><span className="text-gray-500">ATM PIN:</span> <span className="text-white">{data.atmPin || '****'}</span></p>
            </div>
            <p className="text-green-500 animate-pulse">Connecting to remote server...</p>
            <p className="text-green-500">Payload delivered.</p>
          </div>
          {showTransfer && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white text-black p-6 rounded-2xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-bold">Transferring Funds...</span>
                <span className="text-red-600 font-bold">₹45,000.00</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 3 }} className="h-full bg-red-600" />
              </div>
              {transferComplete && <p className="text-center font-bold text-red-600">TRANSFER SUCCESSFUL</p>}
            </motion.div>
          )}
        </motion.div>

        <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="bg-[#1c1c1c] border border-white/10 rounded-3xl flex flex-col shadow-2xl">
          <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-white/5">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center"><Send className="w-4 h-4 text-white" /></div>
            <div><p className="text-xs font-bold">Hacker Group Chat</p><p className="text-[10px] text-green-500">Online</p></div>
          </div>
          <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[400px]">
            {[
              { who: 'Admin', msg: 'Target clicked the link. Monitoring...' },
              { who: 'Shadow', msg: 'Credentials received. Logging in now.' },
              { who: 'Ghost', msg: 'Got the card details. Initiating transfer of ₹45k.', delay: 1 },
              { who: 'Admin', msg: 'Money received. Good work everyone. 💸', delay: 4 },
            ].map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: m.delay || 0 }} className="bg-white/5 p-3 rounded-2xl rounded-tl-none max-w-[80%]">
                <p className="text-xs text-blue-400 font-bold mb-1">{m.who}</p>
                <p className="text-sm">{m.msg}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 6 }} className="mt-12 text-center space-y-6 relative z-10">
        <div className="bg-white text-black px-8 py-4 rounded-2xl font-bold text-xl shadow-2xl">This was a simulation — your real data is safe.</div>
        <button onClick={onNext} className="bg-red-600 hover:bg-red-500 text-white px-12 py-4 rounded-xl font-bold flex items-center gap-2 mx-auto transition-all">
          See what you missed <ArrowRight className="w-5 h-5" />
        </button>
      </motion.div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LESSON SCREEN
   ═══════════════════════════════════════════════════════════ */
export function LessonScreen({ onNext }: { onNext: () => void }) {
  const lessons = [
    { title: 'Suspicious Sender Address', desc: "The email came from 'security-alert@globalbank-secure.com'. Real banks use their official domain (e.g., @globalbank.com).", icon: Mail },
    { title: 'Sense of Urgency', desc: "Phrases like 'URGENT', 'Within 24 Hours', and 'Permanently Suspended' are used to make you panic.", icon: AlertTriangle },
    { title: 'Generic Greeting', desc: "The email used 'Dear Valued Customer' instead of your actual name. Banks usually address you personally.", icon: User },
    { title: 'Suspicious Links', desc: 'The link led to a fake website. Always hover over links to see the real destination URL before clicking.', icon: Send },
    { title: 'Asking for Sensitive Data', desc: 'A bank will NEVER ask for your ATM PIN or CVV on a login page. These are only for transactions.', icon: Lock },
  ];

  return (
    <div className="min-h-screen text-white p-8 font-sans relative z-10">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-[#4F8EF7]/15 rounded-full flex items-center justify-center mx-auto mb-6">
            <Info className="w-10 h-10 text-[#4F8EF7]" />
          </div>
          <h1 className="text-4xl font-bold">
            5 Red Flags <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF]">You Missed</span>
          </h1>
          <p className="text-gray-400 text-lg">Don't feel bad — these attacks are designed to be convincing. Here's how to spot them.</p>
        </div>
        <div className="space-y-5">
          {lessons.map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-[#131929] border border-[#4F8EF7]/10 p-6 rounded-3xl flex gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#4F8EF7]/15 flex items-center justify-center shrink-0">
                <l.icon className="w-6 h-6 text-[#4F8EF7]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#00D4FF]">{l.title}</h3>
                <p className="text-gray-400 leading-relaxed mt-1">{l.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <button onClick={onNext} className="w-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-2">
          I've Learned My Lesson <CheckCircle2 className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   COMPLETION SCREEN
   ═══════════════════════════════════════════════════════════ */
export function CompletionScreen({ onFinish }: { onFinish: () => void }) {
  return (
    <div className="min-h-screen text-white flex items-center justify-center p-6 font-sans relative z-10">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md w-full text-center space-y-8">
        <div className="relative">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-[#4F8EF7] via-purple-500 to-[#00D4FF] rounded-full blur-3xl opacity-20" />
          <div className="relative w-32 h-32 bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] rounded-full mx-auto flex items-center justify-center shadow-2xl shadow-[#4F8EF7]/40">
            <Award className="w-16 h-16 text-white" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Simulation <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF]">Complete!</span></h1>
          <p className="text-gray-400">You've successfully completed the Phishing Email challenge.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#131929] border border-[#4F8EF7]/10 p-6 rounded-3xl">
            <p className="text-3xl font-bold text-[#4F8EF7]">+100</p>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">XP Earned</p>
          </div>
          <div className="bg-[#131929] border border-[#4F8EF7]/10 p-6 rounded-3xl">
            <p className="text-sm font-bold text-amber-500">Badge Unlocked</p>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Phish Hunter</p>
          </div>
        </div>
        <button onClick={onFinish} className="w-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-2">
          Back to Dashboard <ArrowRight className="w-6 h-6" />
        </button>
      </motion.div>
    </div>
  );
}
