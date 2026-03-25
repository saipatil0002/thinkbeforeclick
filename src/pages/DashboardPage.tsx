import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate as motionAnimate } from 'motion/react';
import {
  Shield, Mail, Send, Globe, Play, Clock, Sparkles, Zap, Target, Activity,
  ChevronRight, Lock, Award, BarChart3, Star, TrendingUp, BookOpen, ArrowRight
} from 'lucide-react';
import type { UserData, Screen, UserStats } from '../types';

// Animated counter
const AnimatedCounter = ({ value, duration = 2 }: { value: number; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionVal = useMotionValue(0);
  const rounded = useTransform(motionVal, (v) =>
    value >= 1000 ? Math.round(v).toLocaleString() : Math.round(v).toString()
  );
  const isInView = useInView(ref, { once: true });
  useEffect(() => {
    if (isInView) {
      const c = motionAnimate(motionVal, value, { duration, ease: [0.22, 0.61, 0.36, 1] });
      return c.stop;
    }
  }, [isInView, value, duration, motionVal]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } },
};
const slideRight = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 0.61, 0.36, 1] } },
};

export default function DashboardPage({
  user,
  stats,
  onNavigate,
  onStartScenario,
}: {
  user: UserData;
  stats: UserStats;
  onNavigate: (s: Screen) => void;
  onStartScenario: (simulationId?: string) => void;
}) {
  const xpProgress = Math.min((user.xp % 1000) / 10, 100);
  const nextLevel = (Math.floor(user.xp / 1000) + 1) * 1000;

  const statCards = [
    { label: 'CATEGORIES', value: 6, icon: Target, color: '#4F8EF7' },
    { label: 'SCENARIOS', value: stats.scenariosPlayed, icon: Activity, color: '#a855f7' },
    { label: 'TOTAL XP', value: user.xp, icon: Zap, color: '#00D4FF' },
    { label: 'SAFE MOVES', value: stats.safeOutcomes, icon: TrendingUp, color: '#22c55e' },
  ];

  const scenarioCards = [
    { id: 'phishing-email', title: 'Phishing Email', desc: 'Spot fake sender domains, urgency language, and credential harvesting links.', icon: Mail, xp: 120, difficulty: 'Beginner', scenarios: 1, color: '#f97316', locked: false, tag: 'Most Popular' },
    { id: 'upi-scam', title: 'UPI Scam', desc: 'Identify fake support calls and dangerous collect requests.', icon: Shield, xp: 140, difficulty: 'Intermediate', scenarios: 1, color: '#06b6d4', locked: true },
    { id: 'otp-scam', title: 'OTP Scam', desc: 'Learn to block OTP sharing tricks and protect two-factor authentication.', icon: Send, xp: 130, difficulty: 'Beginner', scenarios: 1, color: '#eab308', locked: true },
    { id: 'fake-job-offer', title: 'Fake Job Offer', desc: 'Detect advance-fee recruitment fraud and document abuse traps.', icon: BookOpen, xp: 120, difficulty: 'Intermediate', scenarios: 1, color: '#a855f7', locked: true },
    { id: 'qr-code-scam', title: 'QR Code Scam', desc: 'Understand why scanning unknown QR can send money out of your account.', icon: Activity, xp: 130, difficulty: 'Intermediate', scenarios: 1, color: '#22c55e', locked: true },
    { id: 'fake-website-login', title: 'Fake Website Login', desc: 'Catch clone portals before credentials and card details are stolen.', icon: Globe, xp: 140, difficulty: 'Advanced', scenarios: 1, color: '#ef4444', locked: true },
    { id: 'instagram-login-scam', title: 'Instagram Login Scam', desc: 'Detect fake Instagram appeal pages before your account gets hijacked.', icon: Globe, xp: 150, difficulty: 'Advanced', scenarios: 1, color: '#fb7185', locked: true },
  ];

  const hasCompletedPhishing = stats.scenariosPlayed > 0 || user.xp >= 100;
  const alwaysUnlockedIds = new Set(['phishing-email', 'fake-website-login']);
  const unlockedScenarioCards = scenarioCards.map((card, index) => ({
    ...card,
    locked: alwaysUnlockedIds.has(card.id) ? false : (index === 0 ? false : !hasCompletedPhishing),
  }));
  const unlockedCount = unlockedScenarioCards.filter((card) => !card.locked).length;

  const leaderboard = [
    { name: 'CyberNinja', xp: 2450, rank: 1, medal: '🥇', change: '+120' },
    { name: 'SecurityPro', xp: 2100, rank: 2, medal: '🥈', change: '+85' },
    { name: 'EthicalHkr', xp: 1850, rank: 3, medal: '🥉', change: '+60' },
    { name: user.email.split('@')[0] || 'You', xp: user.xp, rank: 5, medal: '⭐', change: '+100', isUser: true },
  ];

  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (toast) { const t = setTimeout(() => setToast(null), 3000); return () => clearTimeout(t); }
  }, [toast]);

  return (
    <div className="min-h-screen text-white font-sans relative z-10">
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#131929] border border-[#4F8EF7]/20 text-white px-6 py-3.5 rounded-2xl shadow-2xl shadow-black/30 font-semibold flex items-center gap-3 text-sm"
        >
          <div className="w-2 h-2 rounded-full bg-[#4F8EF7] animate-pulse" />
          {toast}
        </motion.div>
      )}

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid lg:grid-cols-12 gap-6">
          {/* Left 8 cols */}
          <div className="lg:col-span-8 space-y-6">
            {/* Welcome Hero */}
            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl border border-[#4F8EF7]/10 bg-[#131929]/70 backdrop-blur-2xl p-8 md:p-10"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-[#4F8EF7]/15 to-[#00D4FF]/10 rounded-full blur-[80px] pointer-events-none"
              />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.06, 0.14, 0.06] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-20 -left-20 w-56 h-56 bg-[#4F8EF7]/10 rounded-full blur-[70px] pointer-events-none"
              />
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent skew-x-12 pointer-events-none"
              />

              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span className="text-sm font-medium text-amber-400/80">Welcome back</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.15]">
                    Ready to train,{' '}
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] via-[#00D4FF] to-[#4F8EF7]">
                      {user.email.split('@')[0]}
                    </span>
                    ?
                  </h2>
                  <p className="text-gray-400 text-[15px] max-w-md leading-relaxed">
                    Complete simulations, earn XP, and build the instincts to recognize real-world cyber threats.
                  </p>
                  <div className="flex items-center gap-3 pt-2">
                    <motion.button
                      onClick={() => onStartScenario('phishing-email')}
                      whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(79,142,247,0.35)' }}
                      whileTap={{ scale: 0.96 }}
                      className="relative bg-gradient-to-r from-[#4F8EF7] to-[#4F8EF7]/80 text-white font-bold px-7 py-3.5 rounded-2xl flex items-center gap-2.5 shadow-xl shadow-[#4F8EF7]/25 overflow-hidden"
                    >
                      <motion.div
                        animate={{ x: ['-150%', '200%'] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent skew-x-12"
                      />
                      <Play className="w-4 h-4 relative z-10 fill-current" />
                      <span className="relative z-10 text-sm">Start Simulation</span>
                    </motion.button>
                    <div className="bg-[#131929] border border-[#4F8EF7]/10 rounded-2xl px-5 py-3.5 text-sm font-semibold text-gray-300 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      ~5 min
                    </div>
                  </div>
                </div>

                {/* Level ring */}
                <div className="relative shrink-0">
                  <svg width="120" height="120" viewBox="0 0 120 120" className="transform -rotate-90">
                    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(79,142,247,0.08)" strokeWidth="6" />
                    <motion.circle
                      cx="60" cy="60" r="52" fill="none"
                      stroke="url(#lvlGrad)" strokeWidth="6" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 52}`}
                      initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
                      animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - xpProgress / 100) }}
                      transition={{ delay: 0.6, duration: 1.5, ease: [0.22, 0.61, 0.36, 1] }}
                    />
                    <defs>
                      <linearGradient id="lvlGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4F8EF7" />
                        <stop offset="100%" stopColor="#00D4FF" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-white">{user.level}</span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500 mt-0.5">Level</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stat Cards */}
            <motion.div variants={stagger} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {statCards.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUp}
                  whileHover={{ scale: 1.04, y: -4, boxShadow: `0 12px 40px -12px ${stat.color}25` }}
                  className="bg-[#131929]/70 backdrop-blur-2xl border border-[#4F8EF7]/8 rounded-2xl p-5 cursor-default group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${stat.color}15` }}>
                      <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold leading-none mb-0.5">
                        <AnimatedCounter value={stat.value} duration={1.8 + i * 0.2} />
                      </p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.15em]">{stat.label}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Scenario Cards */}
            <div>
              <motion.div variants={fadeUp} className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-lg font-bold tracking-tight">Attack Simulations</h3>
                  <p className="text-xs text-gray-500 mt-0.5">Practice identifying real-world cyber threats</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  {unlockedCount} Available
                </div>
              </motion.div>

              <motion.div variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {unlockedScenarioCards.map((card) => (
                  <motion.div
                    key={card.id}
                    variants={fadeUp}
                    whileHover={!card.locked ? { scale: 1.04, y: -6 } : { scale: 1.01 }}
                    whileTap={!card.locked ? { scale: 0.97 } : {}}
                    onClick={() => {
                      if (card.locked) {
                        setToast(`Complete Phishing Email first to unlock ${card.title}.`);
                      }
                      else onStartScenario(card.id);
                    }}
                    className="relative group cursor-pointer"
                  >
                    {!card.locked && (
                      <motion.div
                        className="absolute -inset-px rounded-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{
                          background: `linear-gradient(135deg, ${card.color}66, #4F8EF755, #00D4FF44, ${card.color}66)`,
                          backgroundSize: '300% 300%',
                        }}
                        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                      />
                    )}

                    <div className={`relative bg-[#131929]/80 backdrop-blur-2xl border border-[#4F8EF7]/8 rounded-3xl p-7 transition-all duration-300 overflow-hidden h-full ${
                      card.locked ? 'opacity-50 grayscale' : 'group-hover:border-transparent group-hover:bg-[#131929]'
                    }`}>
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-5">
                          <div className="w-12 h-12 rounded-2xl flex items-center justify-center relative" style={{ backgroundColor: `${card.color}15` }}>
                            <card.icon className="w-6 h-6" style={{ color: card.color }} />
                          </div>
                          <div className="flex items-center gap-2">
                            {card.tag && (
                              <span className="text-[9px] font-bold uppercase tracking-wider text-[#4F8EF7] bg-[#4F8EF7]/10 px-2.5 py-1 rounded-full">
                                {card.tag}
                              </span>
                            )}
                            {card.locked && (
                              <div className="bg-black/40 p-1.5 rounded-lg backdrop-blur-sm">
                                <Lock className="w-3.5 h-3.5 text-gray-500" />
                              </div>
                            )}
                          </div>
                        </div>

                        <h4 className="text-lg font-bold mb-2 group-hover:text-[#00D4FF] transition-colors duration-300">{card.title}</h4>
                        <p className="text-[13px] text-gray-400 leading-relaxed mb-5 line-clamp-2">{card.desc}</p>

                        <div className="flex items-center gap-2 mb-5">
                          <span className="text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest" style={{ backgroundColor: `${card.color}15`, color: card.color }}>
                            {card.difficulty}
                          </span>
                          <span className="text-[9px] font-bold px-2.5 py-1 rounded-full bg-[#4F8EF7]/10 text-[#4F8EF7] uppercase tracking-widest">
                            {card.scenarios} Scenarios
                          </span>
                        </div>

                        <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between">
                          <span className="text-xs font-bold text-[#00D4FF] flex items-center gap-1.5">
                            <Zap className="w-3.5 h-3.5" />
                            +{card.xp} XP
                          </span>
                          {card.locked ? (
                            <span className="text-[9px] font-bold text-gray-600 uppercase tracking-wider">Coming Soon</span>
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center group-hover:bg-[#4F8EF7] transition-all duration-300">
                              <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors" />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right Sidebar 4 cols */}
          <motion.div variants={stagger} className="lg:col-span-4 space-y-6">
            {/* Profile Card */}
            <motion.div
              variants={fadeUp}
              whileHover={{ borderColor: 'rgba(79,142,247,0.2)' }}
              className="relative bg-[#131929]/70 backdrop-blur-2xl border border-[#4F8EF7]/10 rounded-3xl p-7 overflow-hidden transition-colors duration-300"
            >
              <motion.div
                animate={{ scale: [1, 1.25, 1], opacity: [0.04, 0.1, 0.04] }}
                transition={{ duration: 6, repeat: Infinity }}
                className="absolute -top-16 -right-16 w-44 h-44 bg-[#4F8EF7] rounded-full blur-[70px] pointer-events-none"
              />

              <div className="relative z-10 text-center mb-6">
                <motion.div
                  className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] mx-auto mb-4 flex items-center justify-center text-2xl font-bold"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                >
                  <motion.div
                    className="absolute -inset-1 rounded-full"
                    animate={{ boxShadow: ['0 0 0px rgba(79,142,247,0)', '0 0 25px rgba(79,142,247,0.35)', '0 0 0px rgba(79,142,247,0)'] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  {user.email.substring(0, 2).toUpperCase()}
                </motion.div>
                <h3 className="text-lg font-bold">{user.email.split('@')[0]}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
              </div>

              <div className="space-y-5">
                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400 font-medium">Progress to Level {user.level + 1}</span>
                    <span className="font-bold text-[#4F8EF7]">{Math.round(xpProgress)}%</span>
                  </div>
                  <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${xpProgress}%` }}
                      transition={{ delay: 0.7, duration: 1.4, ease: [0.22, 0.61, 0.36, 1] }}
                      className="h-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] rounded-full relative"
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      />
                    </motion.div>
                  </div>
                  <div className="flex justify-between text-[10px] text-gray-600">
                    <span>{user.xp.toLocaleString()} XP</span>
                    <span>{nextLevel.toLocaleString()} XP</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Total XP', value: user.xp, icon: Zap, color: '#00D4FF' },
                    { label: 'Global Rank', val: '#5', icon: BarChart3, color: '#eab308' },
                    { label: 'Badges', value: user.badges.length || 1, icon: Star, color: '#a855f7' },
                    { label: 'Streak', val: '3d', icon: TrendingUp, color: '#22c55e' },
                  ].map((item) => (
                    <motion.div
                      key={item.label}
                      variants={slideRight}
                      whileHover={{ backgroundColor: 'rgba(79,142,247,0.06)' }}
                      className="bg-[#0A0E1A]/50 border border-[#4F8EF7]/6 rounded-xl p-3.5 transition-all duration-300 cursor-default"
                    >
                      <item.icon className="w-4 h-4 mb-2" style={{ color: item.color }} />
                      <p className="text-lg font-bold leading-none">
                        {'value' in item ? <AnimatedCounter value={item.value!} duration={1.5} /> : item.val}
                      </p>
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.1em] mt-1">{item.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Mini Leaderboard */}
            <motion.div
              variants={fadeUp}
              className="bg-[#131929]/70 backdrop-blur-2xl border border-[#4F8EF7]/10 rounded-3xl p-6 overflow-hidden"
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-sm flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                    <Award className="w-4 h-4 text-amber-500" />
                  </div>
                  Leaderboard
                </h3>
                <motion.button
                  onClick={() => onNavigate('leaderboard')}
                  className="text-[11px] text-[#4F8EF7] hover:text-[#00D4FF] font-semibold transition-colors"
                  whileHover={{ x: 2 }}
                >
                  View All →
                </motion.button>
              </div>

              <div className="space-y-1.5">
                {leaderboard.map((player, i) => (
                  <motion.div
                    key={i}
                    variants={slideRight}
                    whileHover={{ backgroundColor: 'rgba(79,142,247,0.06)', x: 3 }}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-default transition-all duration-300 ${
                      (player as any).isUser ? 'bg-[#4F8EF7]/[0.06] border border-[#4F8EF7]/15' : 'border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-base w-7 text-center">{player.medal}</span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        (player as any).isUser ? 'bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF]' : 'bg-white/[0.06]'
                      }`}>
                        {player.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className={`text-sm font-medium block leading-tight ${(player as any).isUser ? 'text-[#00D4FF]' : ''}`}>
                          {player.name}
                        </span>
                        <span className="text-[10px] text-green-500 font-medium">{player.change}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-gray-400 tabular-nums">{player.xp.toLocaleString()} XP</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
              {[
                { label: 'Learn', icon: BookOpen, screen: 'learning' as Screen, color: '#4F8EF7' },
                { label: 'CyberScore', icon: Activity, screen: 'cyber-score' as Screen, color: '#00D4FF' },
              ].map((item) => (
                <motion.button
                  key={item.label}
                  onClick={() => onNavigate(item.screen)}
                  whileHover={{ scale: 1.04, y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-2xl p-5 text-left group hover:border-[#4F8EF7]/25 transition-all duration-300"
                >
                  <item.icon className="w-5 h-5 mb-3" style={{ color: item.color }} />
                  <p className="text-sm font-bold group-hover:text-[#00D4FF] transition-colors">{item.label}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] text-gray-500">Explore</span>
                    <ArrowRight className="w-3 h-3 text-gray-600" />
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {/* Security Tip */}
            <motion.div
              variants={fadeUp}
              className="bg-gradient-to-br from-[#4F8EF7]/[0.06] to-[#00D4FF]/[0.03] border border-[#4F8EF7]/10 rounded-3xl p-6"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#4F8EF7]/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Shield className="w-5 h-5 text-[#4F8EF7]" />
                </div>
                <div>
                  <h4 className="font-bold text-sm mb-1.5">Security Tip</h4>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Always verify the sender's email domain before clicking any links. Legitimate organizations use their official domain — not lookalikes.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
