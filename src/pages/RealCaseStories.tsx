import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BadgeIndianRupee, Film } from 'lucide-react';
import StoryPlayer, { type StoryCaseData } from '../components/realCases/StoryPlayer';

const CASES: StoryCaseData[] = [
  {
    id: 'upi-fraud',
    title: 'UPI Fraud',
    difficulty: 'Beginner',
    introScenes: [
      { id: 'upi-1', kind: 'notification', title: 'UPI Request Received', body: 'UPI Request ₹50,000 received', amount: '50,000' },
      { id: 'upi-2', kind: 'call', title: 'Bank Support Call', body: 'Approve this request to verify your account.', actor: 'Bank Support' },
      { id: 'upi-3', kind: 'action', title: 'Pending UPI Collect Request', body: 'Scammer pressure is high. Decide now.', amount: '₹50,000' },
    ],
    choicePrompt: 'What will you do?',
    choiceOptions: [
      { id: 'upi-approve', label: 'Approve', isSafe: false },
      { id: 'upi-reject', label: 'Reject', isSafe: true },
    ],
    riskyEndingScenes: [
      { id: 'upi-4', kind: 'loss', title: 'Payment Successful', body: 'Money deducted from your account.', amount: '50,000' },
      { id: 'upi-5', kind: 'warning', title: 'Never approve unknown requests', body: 'Always verify through official app support.' },
    ],
    safeEndingScenes: [
      { id: 'upi-safe-1', kind: 'success', title: 'Request Rejected', body: 'Fraud attempt blocked. Your money is safe.' },
      { id: 'upi-safe-2', kind: 'warning', title: 'Correct Action', body: 'Never approve unknown UPI collect requests.' },
    ],
    learnMoreUrl: 'https://www.cybercrime.gov.in',
    summary: 'Fake bank support pressures victim to approve a UPI collect request and steal funds instantly.',
  },
  {
    id: 'otp-scam',
    title: 'OTP Scam',
    difficulty: 'Intermediate',
    introScenes: [
      { id: 'otp-1', kind: 'notification', title: 'Critical KYC SMS', body: 'Your KYC will be blocked today. Call now.' },
      { id: 'otp-2', kind: 'call', title: 'Telecom Verification', body: 'Share OTP to avoid SIM deactivation.', actor: 'Telecom Desk' },
      { id: 'otp-3', kind: 'action', title: 'OTP Requested', body: 'Caller asks for OTP to "verify" your profile.' },
    ],
    choicePrompt: 'What will you do?',
    choiceOptions: [
      { id: 'otp-share', label: 'Share OTP', isSafe: false },
      { id: 'otp-refuse', label: 'Refuse & Report', isSafe: true },
    ],
    riskyEndingScenes: [
      { id: 'otp-4', kind: 'loss', title: 'Account Hacked', body: 'OTP used to reset sessions and steal money.', amount: '85,000' },
      { id: 'otp-5', kind: 'warning', title: 'Never share OTP with anyone', body: 'OTP is equal to giving away your account key.' },
    ],
    safeEndingScenes: [
      { id: 'otp-safe-1', kind: 'success', title: 'OTP Protected', body: 'Scammer failed because you refused to share OTP.' },
      { id: 'otp-safe-2', kind: 'warning', title: 'Correct Action', body: 'Banks and telecom teams never ask for OTP on calls.' },
    ],
    learnMoreUrl: 'https://www.cybercrime.gov.in',
    summary: 'KYC panic plus fake telecom call tricks users into sharing OTP and losing account access.',
  },
  {
    id: 'fake-job-offer',
    title: 'Fake Job Offer',
    difficulty: 'Advanced',
    introScenes: [
      { id: 'job-1', kind: 'chat', title: 'WhatsApp Offer', body: 'Work from home offer! Registration just ₹500.', actor: 'HR Recruiter' },
      { id: 'job-2', kind: 'chat', title: 'More Fees', body: 'Security deposit and ID verification payment needed.', actor: 'HR Recruiter' },
      { id: 'job-3', kind: 'action', title: 'Payment Request', body: 'Requests keep increasing before joining date.' },
    ],
    choicePrompt: 'What will you do?',
    choiceOptions: [
      { id: 'job-pay', label: 'Pay Now', isSafe: false },
      { id: 'job-stop', label: 'Stop & Verify', isSafe: true },
    ],
    riskyEndingScenes: [
      { id: 'job-4', kind: 'loss', title: 'Scammer Disappeared', body: 'Total fraud loss after repeated fee payments.', amount: '1,20,000' },
      { id: 'job-5', kind: 'warning', title: 'No real job asks for money', body: 'Legit hiring never requires payment from candidates.' },
    ],
    safeEndingScenes: [
      { id: 'job-safe-1', kind: 'success', title: 'Fraud Prevented', body: 'You paused, verified, and avoided the trap.' },
      { id: 'job-safe-2', kind: 'warning', title: 'Correct Action', body: 'Always verify recruiter identity on official company pages.' },
    ],
    learnMoreUrl: 'https://www.cybercrime.gov.in',
    summary: 'Scammers use fake HR chats and layered fees to exploit job seekers with high emotional pressure.',
  },
];

const difficultyStyles: Record<StoryCaseData['difficulty'], string> = {
  Beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/20',
  Intermediate: 'bg-amber-500/15 text-amber-300 border-amber-400/20',
  Advanced: 'bg-red-500/15 text-red-300 border-red-400/20',
};

const lossByCaseId: Record<string, string> = {
  'upi-fraud': '₹50,000',
  'otp-scam': '₹85,000',
  'fake-job-offer': '₹1,20,000',
};

export default function RealCaseStories() {
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const selectedCase = useMemo(
    () => CASES.find((c) => c.id === selectedCaseId) ?? null,
    [selectedCaseId],
  );

  return (
    <div className="min-h-screen relative z-10 px-4 sm:px-6 lg:px-8 py-8" style={{ background: '#0F1A3E' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-white">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight">Real Indian Cyber Case Stories</h1>
          <p className="mt-2 text-sm md:text-base text-slate-300">
            Tap a case to enter full-screen story mode. Scenes auto-play like reels with interactive decisions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {CASES.map((story) => (
            <motion.button
              key={story.id}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectedCaseId(story.id)}
              className="text-left rounded-2xl border border-cyan-300/10 bg-slate-900/45 p-5 backdrop-blur-xl transition-all hover:border-cyan-300/50"
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="text-lg font-bold text-white">{story.title}</h2>
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${difficultyStyles[story.difficulty]}`}>
                  {story.difficulty}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed min-h-12">{story.summary}</p>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <BadgeIndianRupee className="w-3.5 h-3.5" /> {lossByCaseId[story.id]} at risk
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300">
                  <Film className="w-3.5 h-3.5" /> Story Mode
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCase && (
          <StoryPlayer
            story={selectedCase}
            onClose={() => setSelectedCaseId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
