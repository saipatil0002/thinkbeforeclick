import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Shield, ShieldAlert, ShieldCheck, TrendingUp, AlertTriangle, CheckCircle2,
  Mail, Globe, Key, Wifi, Smartphone, Eye, ChevronRight, Download, MessageCircle, Linkedin
} from 'lucide-react';
import type { UserData, Screen, UserStats, CyberScoreCategory } from '../types';

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } };

type IconType = typeof Mail;

type ScoreCategory = CyberScoreCategory & {
  icon: IconType;
};

const CATEGORY_ICONS: Record<CyberScoreCategory['key'], IconType> = {
  'phishing-awareness': Mail,
  'web-safety': Globe,
  'password-hygiene': Key,
  'network-security': Wifi,
  'device-security': Smartphone,
  'privacy-practices': Eye,
};

function getOverallScore(cats: ScoreCategory[]) {
  if (cats.length === 0) return 0;
  return Math.round(cats.reduce((a, c) => a + c.score, 0) / cats.length);
}

function getScoreLabel(score: number) {
  if (score >= 80) return { label: 'Excellent', color: '#22c55e', desc: 'You have strong cybersecurity habits. Keep it up!' };
  if (score >= 60) return { label: 'Good', color: '#4F8EF7', desc: 'Solid awareness, but some areas need improvement.' };
  if (score >= 40) return { label: 'Fair', color: '#f97316', desc: 'Several areas need attention to stay safe online.' };
  return { label: 'Needs Work', color: '#ef4444', desc: 'Your cyber habits put you at risk. Start improving today.' };
}

function ScoreGauge({ score }: { score: number }) {
  const radius = 90;
  const circumference = Math.PI * radius; // half-circle
  const offset = circumference * (1 - score / 100);
  const { label, color } = getScoreLabel(score);

  return (
    <div className="relative w-56 h-32 mx-auto">
      <svg viewBox="0 0 200 110" className="w-full h-full">
        {/* Background arc */}
        <path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke="#1a2236"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Score arc */}
        <motion.path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
        />
        {/* Glow */}
        <motion.path
          d="M 10 100 A 90 90 0 0 1 190 100"
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 2, ease: [0.22, 0.61, 0.36, 1], delay: 0.3 }}
          style={{ filter: `blur(8px)`, opacity: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
          className="text-4xl font-black leading-none"
          style={{ color }}
        >
          {score}
        </motion.span>
        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{label}</span>
      </div>
    </div>
  );
}

export default function CyberScorePage({ user, stats, onNavigate }: { user: UserData; stats: UserStats; onNavigate: (s: Screen) => void }) {
  const [expandedCat, setExpandedCat] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const scoreCategories: ScoreCategory[] = (stats.cyberScoreCategories || []).map((cat) => ({
    ...cat,
    icon: CATEGORY_ICONS[cat.key] || Shield,
  }));

  const overallScore = getOverallScore(scoreCategories);
  const { desc: overallDesc, color: overallColor } = getScoreLabel(overallScore);

  const weakAreas = [...scoreCategories].sort((a, b) => a.score - b.score).slice(0, 3);
  const strongAreas = [...scoreCategories].sort((a, b) => b.score - a.score).slice(0, 2);

  const profileName = user.email.split('@')[0] || 'user';
  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';
  const shareText = `My CyberSelf Score is ${overallScore}/100 (${getScoreLabel(overallScore).label}). I am training against phishing and fraud with ThinkBeforeClick.`;

  const handleShareWhatsApp = () => {
    const message = `${shareText} ${appUrl}`.trim();
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareLinkedIn = async () => {
    const shareUrl = `${appUrl}/`;
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(linkedinUrl, '_blank', 'noopener,noreferrer');

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`.trim());
        setActionMessage('LinkedIn window opened. Score summary copied to clipboard.');
        window.setTimeout(() => setActionMessage(null), 2800);
      } catch {
        setActionMessage('LinkedIn window opened.');
        window.setTimeout(() => setActionMessage(null), 2000);
      }
    }
  };

  const handleExportPdf = () => {
    const popup = window.open('', '_blank', 'width=980,height=1200');
    const generatedAt = new Date().toLocaleString();
    const categoryRows = scoreCategories
      .map((cat) => `<tr><td style="padding:8px 0;border-bottom:1px solid #e2e8f0;">${cat.name}</td><td style="padding:8px 0;text-align:right;border-bottom:1px solid #e2e8f0;">${cat.score}/100</td></tr>`)
      .join('');

    const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Cyber Score Report</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif; margin: 28px; color: #0f172a; }
    .wrap { max-width: 760px; margin: 0 auto; }
    .card { border: 1px solid #cbd5e1; border-radius: 12px; padding: 18px; margin-top: 16px; }
    h1 { margin: 0; font-size: 26px; }
    .muted { color: #475569; font-size: 13px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
    .badge { display: inline-block; padding: 6px 10px; border-radius: 8px; background: #e2e8f0; font-size: 12px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>CyberSelf Score Report</h1>
    <p class="muted">Generated for ${profileName} • ${generatedAt}</p>
    <div class="card">
      <p style="margin:0 0 8px 0;font-size:13px;color:#334155;">Overall Performance</p>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <p style="margin:0;font-size:34px;font-weight:800;">${overallScore}/100</p>
        <span class="badge">${getScoreLabel(overallScore).label}</span>
      </div>
      <p style="margin:10px 0 0 0;font-size:13px;color:#475569;">${getScoreLabel(overallScore).desc}</p>
    </div>
    <div class="card">
      <p style="margin:0 0 8px 0;font-size:13px;color:#334155;">Category Breakdown</p>
      <table>
        ${categoryRows || '<tr><td style="padding:8px 0;color:#64748b;">No category data yet</td><td></td></tr>'}
      </table>
    </div>
    <div class="card">
      <p style="margin:0;font-size:13px;color:#334155;">Recommended Focus</p>
      <ul style="margin:8px 0 0 0;padding-left:18px;color:#334155;font-size:13px;line-height:1.6;">
        <li>Verify suspicious URLs independently before login.</li>
        <li>Report phishing attempts quickly to reduce spread.</li>
        <li>Practice simulation modules weekly to improve response speed.</li>
      </ul>
    </div>
  </div>
</body>
</html>`;

    if (!popup) {
      window.print();
      return;
    }

    popup.document.open();
    popup.document.write(html);
    popup.document.close();
    popup.focus();
    window.setTimeout(() => {
      popup.print();
    }, 350);
  };

  return (
    <div className="min-h-screen text-white font-sans relative z-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">

          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#4F8EF7]/20 to-[#00D4FF]/10 rounded-xl flex items-center justify-center border border-[#4F8EF7]/15">
                  <Shield className="w-5 h-5 text-[#4F8EF7]" />
                </div>
                <h1 className="text-2xl font-bold">CyberSelf Score</h1>
              </div>
              <p className="text-sm text-gray-400">Your personalized cybersecurity health report</p>
            </div>
            <div className="flex items-center flex-wrap gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShareLinkedIn}
                className="bg-[#131929] border border-[#4F8EF7]/15 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#4F8EF7]/30 transition-all"
              >
                <Linkedin className="w-3.5 h-3.5" />
                Share to LinkedIn
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleShareWhatsApp}
                className="bg-[#131929] border border-[#4F8EF7]/15 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#4F8EF7]/30 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Share to WhatsApp
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleExportPdf}
                className="bg-[#131929] border border-[#4F8EF7]/15 px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 hover:border-[#4F8EF7]/30 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export PDF
              </motion.button>
            </div>
          </motion.div>

          {actionMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-lg border border-cyan-500/35 bg-cyan-500/10 px-3 py-2 text-xs text-cyan-100"
            >
              {actionMessage}
            </motion.div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column: Overall Score */}
            <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-8 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-6">Overall Score</p>
              <ScoreGauge score={overallScore} />
              <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-xs mx-auto">
                {scoreCategories.length > 0
                  ? overallDesc
                  : 'Complete at least one simulation to generate your personalized cyber score.'}
              </p>

              <div className="mt-6 pt-6 border-t border-white/[0.04] space-y-3">
                <div className="flex items-center gap-3 text-left p-3 bg-[#0A0E1A]/50 rounded-xl">
                  <TrendingUp className="w-4 h-4 text-[#22c55e] shrink-0" />
                  <div>
                    <p className="text-xs font-bold">+12 points</p>
                    <p className="text-[10px] text-gray-500">improvement this month</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-left p-3 bg-[#0A0E1A]/50 rounded-xl">
                  <Shield className="w-4 h-4 text-[#4F8EF7] shrink-0" />
                  <div>
                    <p className="text-xs font-bold">Top 35%</p>
                    <p className="text-[10px] text-gray-500">of all platform users</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Middle + Right: Category Breakdown */}
            <div className="lg:col-span-2 space-y-6">
              {/* Category Bars */}
              <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-5 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4F8EF7]" />
                  Category Breakdown
                </h3>
                {scoreCategories.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-[#4F8EF7]/25 bg-[#0A0E1A]/35 p-6 text-center">
                    <p className="text-sm font-semibold text-white">No scored categories yet</p>
                    <p className="text-xs text-gray-500 mt-1">Your score will show only the attack types you have actually completed.</p>
                  </div>
                ) : (
                <div className="space-y-4">
                  {scoreCategories.map((cat, i) => {
                    const { color } = getScoreLabel(cat.score);
                    const isExpanded = expandedCat === cat.name;

                    return (
                      <motion.div
                        key={cat.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + i * 0.06 }}
                      >
                        <button
                          onClick={() => setExpandedCat(isExpanded ? null : cat.name)}
                          className="w-full group"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${cat.color}15` }}>
                              <cat.icon className="w-4 h-4" style={{ color: cat.color }} />
                            </div>
                            <span className="text-xs font-semibold flex-1 text-left">{cat.name}</span>
                            <span className="text-sm font-black tabular-nums" style={{ color }}>{cat.score}</span>
                            <span className="text-[10px] text-gray-600">/100</span>
                            <ChevronRight className={`w-4 h-4 text-gray-600 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                          </div>
                          <div className="h-2 bg-[#0A0E1A] rounded-full overflow-hidden ml-11">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${cat.score}%` }}
                              transition={{ duration: 1, delay: 0.2 + i * 0.06 }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: color }}
                            />
                          </div>
                        </button>

                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="ml-11 mt-3 space-y-2"
                          >
                            {cat.tips.map((tip, j) => (
                              <div key={j} className="flex items-start gap-2 bg-[#0A0E1A]/50 p-3 rounded-xl">
                                <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: cat.color }} />
                                <span className="text-xs text-gray-400">{tip}</span>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
                )}
              </motion.div>

              {/* Risk Assessment */}
              <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
                {/* Weak Areas */}
                <div className="bg-[#131929]/70 border border-red-500/10 rounded-3xl p-5">
                  <h3 className="text-sm font-bold mb-4 flex items-center gap-2 text-red-400">
                    <ShieldAlert className="w-4 h-4" />
                    Needs Improvement
                  </h3>
                  <div className="space-y-3">
                    {weakAreas.map((area) => (
                      <div key={area.name} className="flex items-center gap-3 p-3 bg-red-500/[0.04] rounded-xl border border-red-500/[0.06]">
                        <area.icon className="w-4 h-4 text-red-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold">{area.name}</p>
                          <p className="text-[10px] text-gray-500">Score: {area.score}/100</p>
                        </div>
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400/60" />
                      </div>
                    ))}
                    {weakAreas.length === 0 && <p className="text-xs text-gray-500">No data yet.</p>}
                  </div>
                </div>

                {/* Strong Areas */}
                <div className="bg-[#131929]/70 border border-green-500/10 rounded-3xl p-5">
                  <h3 className="text-sm font-bold mb-4 flex items-center gap-2 text-green-400">
                    <ShieldCheck className="w-4 h-4" />
                    Strong Areas
                  </h3>
                  <div className="space-y-3">
                    {strongAreas.map((area) => (
                      <div key={area.name} className="flex items-center gap-3 p-3 bg-green-500/[0.04] rounded-xl border border-green-500/[0.06]">
                        <area.icon className="w-4 h-4 text-green-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold">{area.name}</p>
                          <p className="text-[10px] text-gray-500">Score: {area.score}/100</p>
                        </div>
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-400/60" />
                      </div>
                    ))}
                    {strongAreas.length === 0 && <p className="text-xs text-gray-500">No data yet.</p>}
                  </div>
                </div>
              </motion.div>

              {/* Recommendations */}
              <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#4F8EF7]/[0.06] to-[#00D4FF]/[0.03] border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#4F8EF7]" />
                  Recommended Next Steps
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { text: 'Complete the Password Security module', action: 'learning', color: '#a855f7' },
                    { text: 'Practice the Public WiFi simulation', action: 'email-scenario', color: '#f97316' },
                    { text: 'Review your web safety practices', action: 'learning', color: '#00D4FF' },
                    { text: 'Enable 2FA on your accounts', action: 'profile', color: '#22c55e' },
                  ].map((rec, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.02, x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate(rec.action as Screen)}
                      className="flex items-center gap-3 p-3 bg-[#0A0E1A]/40 rounded-xl text-left group hover:bg-[#0A0E1A]/60 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: rec.color }} />
                      <span className="text-xs text-gray-300 group-hover:text-white transition-colors flex-1">{rec.text}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-600 group-hover:text-gray-400 transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
