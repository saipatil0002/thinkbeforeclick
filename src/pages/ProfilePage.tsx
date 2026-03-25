import { motion } from 'motion/react';
import {
  Shield, Zap, Star, TrendingUp, BarChart3, Award, Clock, Mail, Globe, Lock,
  CheckCircle2, Calendar, Activity, Eye, Bell, Settings, Edit3
} from 'lucide-react';
import type { UserData } from '../types';

const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } };

const badges = [
  { name: 'Phish Hunter', icon: Mail, desc: 'Identified a phishing email', color: '#4F8EF7', earned: true },
  { name: 'Link Inspector', icon: Globe, desc: 'Detected a fake website', color: '#00D4FF', earned: true },
  { name: 'Password Pro', icon: Lock, desc: 'Completed password challenge', color: '#a855f7', earned: false },
  { name: 'First Strike', icon: Zap, desc: 'Completed first simulation', color: '#22c55e', earned: true },
  { name: 'Streak Master', icon: TrendingUp, desc: '7-day learning streak', color: '#f97316', earned: false },
  { name: 'Top 10', icon: Award, desc: 'Reached Top 10 on leaderboard', color: '#eab308', earned: false },
  { name: 'Quick Learner', icon: Clock, desc: 'Completed 5 modules in a day', color: '#ec4899', earned: false },
  { name: 'Shield Bearer', icon: Shield, desc: 'Perfect score on any sim', color: '#14b8a6', earned: false },
];

const activityLog = [
  { action: 'Completed Phishing Email simulation', xp: '+100 XP', time: '2 hours ago', icon: CheckCircle2, color: '#22c55e' },
  { action: 'Earned "Phish Hunter" badge', xp: '+50 XP', time: '2 hours ago', icon: Award, color: '#eab308' },
  { action: 'Started OTP Fraud module', xp: '', time: '1 day ago', icon: Activity, color: '#4F8EF7' },
  { action: 'Reached Level 2', xp: '+200 XP', time: '3 days ago', icon: TrendingUp, color: '#a855f7' },
  { action: 'Joined ThinkBeforeClick', xp: '+50 XP', time: '1 week ago', icon: Star, color: '#00D4FF' },
];

export default function ProfilePage({ user }: { user: UserData }) {
  const xpProgress = Math.min((user.xp % 1000) / 10, 100);
  const nextLevel = (Math.floor(user.xp / 1000) + 1) * 1000;
  const earnedBadges = badges.filter(b => b.earned).length;

  return (
    <div className="min-h-screen text-white font-sans relative z-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">

          {/* Profile Hero */}
          <motion.div variants={fadeUp} className="relative bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl overflow-hidden">
            {/* Cover */}
            <div className="h-40 bg-gradient-to-r from-[#4F8EF7]/20 via-[#00D4FF]/10 to-[#4F8EF7]/20 relative">
              <motion.div
                animate={{ x: ['-120%', '220%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-12 pointer-events-none"
              />
            </div>

            <div className="px-8 pb-8 -mt-16 relative z-10">
              <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="relative"
                >
                  <motion.div
                    animate={{ boxShadow: ['0 0 0px rgba(79,142,247,0)', '0 0 30px rgba(79,142,247,0.4)', '0 0 0px rgba(79,142,247,0)'] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-28 h-28 rounded-3xl bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] flex items-center justify-center text-4xl font-bold border-4 border-[#0A0E1A] shadow-2xl"
                  >
                    {user.email.substring(0, 2).toUpperCase()}
                  </motion.div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-green-500 rounded-lg border-3 border-[#0A0E1A] flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                </motion.div>

                <div className="flex-1">
                  <h1 className="text-2xl font-bold">{user.email.split('@')[0]}</h1>
                  <p className="text-gray-400 text-sm">{user.email}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="inline-flex items-center gap-1.5 bg-[#4F8EF7]/10 border border-[#4F8EF7]/20 px-3 py-1 rounded-full text-[10px] font-bold text-[#4F8EF7] uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4F8EF7] animate-pulse" />
                      Level {user.level}
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#00D4FF]/10 border border-[#00D4FF]/20 px-3 py-1 rounded-full text-[10px] font-bold text-[#00D4FF] uppercase tracking-widest">
                      {user.xp.toLocaleString()} XP
                    </span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-[#131929] border border-[#4F8EF7]/15 px-5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 hover:border-[#4F8EF7]/30 transition-all"
                >
                  <Edit3 className="w-4 h-4" />
                  Edit Profile
                </motion.button>
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left: Stats + Badges */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Stats */}
              <motion.div variants={fadeUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: 'Total XP', value: user.xp.toLocaleString(), icon: Zap, color: '#00D4FF' },
                  { label: 'Global Rank', value: '#5', icon: BarChart3, color: '#eab308' },
                  { label: 'Badges', value: `${earnedBadges}/${badges.length}`, icon: Star, color: '#a855f7' },
                  { label: 'Streak', value: '3 days', icon: TrendingUp, color: '#22c55e' },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.04, y: -4 }}
                    className="bg-[#131929]/70 border border-[#4F8EF7]/8 rounded-2xl p-5 cursor-default"
                  >
                    <stat.icon className="w-5 h-5 mb-3" style={{ color: stat.color }} />
                    <p className="text-xl font-bold leading-none">{stat.value}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.15em] mt-1">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* XP Progress */}
              <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#4F8EF7]" />
                  Level Progress
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Level {user.level} → Level {user.level + 1}</span>
                    <span className="font-bold text-[#4F8EF7]">{Math.round(xpProgress)}%</span>
                  </div>
                  <div className="h-3 bg-[#0A0E1A] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${xpProgress}%` }}
                      transition={{ duration: 1.5, ease: [0.22, 0.61, 0.36, 1] }}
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
              </motion.div>

              {/* Badges */}
              <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-5 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-500" />
                  Badges & Achievements
                  <span className="ml-auto text-[10px] text-gray-500 font-bold uppercase tracking-widest">{earnedBadges} / {badges.length} earned</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {badges.map((badge, i) => (
                    <motion.div
                      key={badge.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      whileHover={badge.earned ? { scale: 1.08, y: -4 } : {}}
                      className={`relative bg-[#0A0E1A]/60 border rounded-2xl p-4 text-center transition-all ${
                        badge.earned
                          ? 'border-[#4F8EF7]/15 cursor-default'
                          : 'border-white/[0.04] opacity-40 grayscale'
                      }`}
                    >
                      {badge.earned && (
                        <motion.div
                          animate={{ opacity: [0.05, 0.15, 0.05] }}
                          transition={{ duration: 3, repeat: Infinity }}
                          className="absolute inset-0 rounded-2xl"
                          style={{ backgroundColor: `${badge.color}10` }}
                        />
                      )}
                      <div className="relative z-10">
                        <div className="w-10 h-10 mx-auto rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: `${badge.color}15` }}>
                          <badge.icon className="w-5 h-5" style={{ color: badge.color }} />
                        </div>
                        <p className="text-xs font-bold leading-tight">{badge.name}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{badge.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right: Activity + Settings */}
            <div className="space-y-6">
              {/* Activity */}
              <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-5 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  {activityLog.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.08 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5" style={{ backgroundColor: `${item.color}15` }}>
                        <item.icon className="w-4 h-4" style={{ color: item.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium leading-relaxed">{item.action}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[10px] text-gray-500">{item.time}</span>
                          {item.xp && <span className="text-[10px] font-bold text-[#00D4FF]">{item.xp}</span>}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Quick Settings */}
              <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <Settings className="w-4 h-4 text-gray-400" />
                  Quick Settings
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Email Notifications', icon: Bell, enabled: true },
                    { label: 'Public Profile', icon: Eye, enabled: true },
                    { label: 'Show on Leaderboard', icon: BarChart3, enabled: true },
                  ].map((setting) => (
                    <div key={setting.label} className="flex items-center justify-between p-3 bg-[#0A0E1A]/40 rounded-xl">
                      <div className="flex items-center gap-3">
                        <setting.icon className="w-4 h-4 text-gray-500" />
                        <span className="text-xs font-medium">{setting.label}</span>
                      </div>
                      <div className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${setting.enabled ? 'bg-[#4F8EF7]' : 'bg-gray-700'}`}>
                        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${setting.enabled ? 'translate-x-5' : ''}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Member Since */}
              <motion.div variants={fadeUp} className="bg-gradient-to-br from-[#4F8EF7]/[0.06] to-[#00D4FF]/[0.03] border border-[#4F8EF7]/10 rounded-3xl p-5">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-[#4F8EF7]" />
                  <div>
                    <p className="text-xs font-bold">Member Since</p>
                    <p className="text-[10px] text-gray-500">March 2026</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
