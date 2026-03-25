import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, BookOpen, Lock, Play, CheckCircle2, Clock, Star, Award, ChevronRight,
  Mail, Globe, Smartphone, Key, Wifi, Database, Search, Filter
} from 'lucide-react';
import type { UserData, Screen } from '../types';

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } } };

const categories = ['All', 'Phishing', 'Passwords', 'Social Engineering', 'Network', 'Privacy'];

interface Module {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: typeof Mail;
  color: string;
  lessons: number;
  completedLessons: number;
  xpReward: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedTime: string;
  locked: boolean;
}

const modules: Module[] = [
  {
    id: 'phishing-101',
    title: 'Phishing Emails 101',
    description: 'Learn to identify phishing emails, analyze suspicious links, and understand common social engineering tactics used in email attacks.',
    category: 'Phishing',
    icon: Mail,
    color: '#4F8EF7',
    lessons: 5,
    completedLessons: 5,
    xpReward: 500,
    difficulty: 'Beginner',
    estimatedTime: '30 min',
    locked: false,
  },
  {
    id: 'fake-websites',
    title: 'Spotting Fake Websites',
    description: 'Understand URL structure, SSL certificates, and visual cues that reveal fraudulent websites mimicking legitimate services.',
    category: 'Phishing',
    icon: Globe,
    color: '#00D4FF',
    lessons: 4,
    completedLessons: 2,
    xpReward: 400,
    difficulty: 'Beginner',
    estimatedTime: '25 min',
    locked: false,
  },
  {
    id: 'otp-fraud',
    title: 'OTP & SMS Fraud',
    description: 'Recognize OTP interception methods, SIM swapping attacks, and techniques used to steal one-time passwords.',
    category: 'Social Engineering',
    icon: Smartphone,
    color: '#a855f7',
    lessons: 4,
    completedLessons: 0,
    xpReward: 450,
    difficulty: 'Intermediate',
    estimatedTime: '35 min',
    locked: false,
  },
  {
    id: 'password-security',
    title: 'Password Security',
    description: 'Master password hygiene, understand hashing, cracking techniques, and learn to use password managers effectively.',
    category: 'Passwords',
    icon: Key,
    color: '#22c55e',
    lessons: 6,
    completedLessons: 0,
    xpReward: 600,
    difficulty: 'Beginner',
    estimatedTime: '40 min',
    locked: false,
  },
  {
    id: 'wifi-security',
    title: 'Public WiFi Dangers',
    description: 'Understand man-in-the-middle attacks, evil twin networks, and how to stay safe on public wireless networks.',
    category: 'Network',
    icon: Wifi,
    color: '#f97316',
    lessons: 3,
    completedLessons: 0,
    xpReward: 350,
    difficulty: 'Intermediate',
    estimatedTime: '20 min',
    locked: true,
  },
  {
    id: 'data-privacy',
    title: 'Data Privacy Essentials',
    description: 'Learn about personal data protection, privacy settings, tracking prevention, and your digital footprint.',
    category: 'Privacy',
    icon: Database,
    color: '#ec4899',
    lessons: 5,
    completedLessons: 0,
    xpReward: 500,
    difficulty: 'Beginner',
    estimatedTime: '35 min',
    locked: true,
  },
  {
    id: 'social-engineering',
    title: 'Social Engineering Tactics',
    description: 'Deep dive into pretexting, baiting, tailgating, and other manipulation techniques used by cyber attackers.',
    category: 'Social Engineering',
    icon: Shield,
    color: '#14b8a6',
    lessons: 5,
    completedLessons: 0,
    xpReward: 550,
    difficulty: 'Advanced',
    estimatedTime: '45 min',
    locked: true,
  },
  {
    id: 'two-factor',
    title: '2FA & MFA Deep Dive',
    description: 'Explore multi-factor authentication methods, hardware keys, authenticator apps, and biometrics security.',
    category: 'Passwords',
    icon: Lock,
    color: '#eab308',
    lessons: 4,
    completedLessons: 0,
    xpReward: 400,
    difficulty: 'Intermediate',
    estimatedTime: '30 min',
    locked: true,
  },
];

const difficultyColors: Record<string, string> = {
  Beginner: '#22c55e',
  Intermediate: '#f97316',
  Advanced: '#ef4444',
};

export default function LearningPage({ user, onNavigate }: { user: UserData; onNavigate: (s: Screen) => void }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = modules.filter(m => {
    const matchCat = activeCategory === 'All' || m.category === activeCategory;
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalLessons = modules.reduce((a, m) => a + m.lessons, 0);
  const completedLessons = modules.reduce((a, m) => a + m.completedLessons, 0);
  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="min-h-screen text-white font-sans relative z-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-6">

          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end gap-6 justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#4F8EF7]/20 to-[#00D4FF]/10 rounded-xl flex items-center justify-center border border-[#4F8EF7]/15">
                  <BookOpen className="w-5 h-5 text-[#4F8EF7]" />
                </div>
                <h1 className="text-2xl font-bold">Learning Modules</h1>
              </div>
              <p className="text-sm text-gray-400">Master cybersecurity through interactive lessons and hands-on challenges</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400">
              <span className="bg-[#131929] px-3 py-1.5 rounded-lg border border-[#4F8EF7]/10">
                <span className="text-white font-bold">{modules.length}</span> Modules
              </span>
              <span className="bg-[#131929] px-3 py-1.5 rounded-lg border border-[#4F8EF7]/10">
                <span className="text-white font-bold">{totalLessons}</span> Lessons
              </span>
            </div>
          </motion.div>

          {/* Progress Overview */}
          <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Ring */}
              <div className="relative w-20 h-20 shrink-0">
                <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#1a2236" strokeWidth="6" />
                  <motion.circle
                    cx="40" cy="40" r="34" fill="none" stroke="url(#progressGrad)" strokeWidth="6"
                    strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 34}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - overallProgress / 100) }}
                    transition={{ duration: 1.5, ease: [0.22, 0.61, 0.36, 1] }}
                  />
                  <defs><linearGradient id="progressGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#4F8EF7" /><stop offset="100%" stopColor="#00D4FF" /></linearGradient></defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold">{overallProgress}%</span>
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm mb-1">Overall Progress</h3>
                <p className="text-xs text-gray-400 mb-3">{completedLessons} of {totalLessons} lessons completed</p>
                <div className="h-2 bg-[#0A0E1A] rounded-full overflow-hidden w-full max-w-md">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${overallProgress}%` }}
                    transition={{ duration: 1.2 }}
                    className="h-full bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] rounded-full"
                  />
                </div>
              </div>
              <div className="flex gap-4 shrink-0">
                {[
                  { label: 'In Progress', value: modules.filter(m => m.completedLessons > 0 && m.completedLessons < m.lessons).length, color: '#f97316' },
                  { label: 'Completed', value: modules.filter(m => m.completedLessons === m.lessons).length, color: '#22c55e' },
                  { label: 'Locked', value: modules.filter(m => m.locked).length, color: '#6b7280' },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <p className="text-lg font-bold" style={{ color: s.color }}>{s.value}</p>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Search + Categories */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search modules..."
                className="w-full bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-[#4F8EF7]/30"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map(cat => (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? 'bg-[#4F8EF7] text-white shadow-lg shadow-[#4F8EF7]/20'
                      : 'bg-[#131929]/70 text-gray-400 border border-[#4F8EF7]/8 hover:border-[#4F8EF7]/20'
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Module Grid */}
          <motion.div layout className="grid md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((mod, i) => {
                const progress = mod.lessons > 0 ? Math.round((mod.completedLessons / mod.lessons) * 100) : 0;
                const isComplete = mod.completedLessons === mod.lessons && mod.lessons > 0;

                return (
                  <motion.div
                    key={mod.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={!mod.locked ? { y: -6, transition: { duration: 0.2 } } : {}}
                    className={`group bg-[#131929]/70 border rounded-3xl p-6 relative overflow-hidden transition-all ${
                      mod.locked
                        ? 'border-white/[0.04] opacity-55'
                        : isComplete
                        ? 'border-green-500/15'
                        : 'border-[#4F8EF7]/10 hover:border-[#4F8EF7]/25'
                    }`}
                  >
                    {/* Glow on hover */}
                    {!mod.locked && (
                      <div
                        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{ background: `radial-gradient(ellipse at 30% 20%, ${mod.color}08, transparent 60%)` }}
                      />
                    )}

                    <div className="relative z-10">
                      {/* Top row */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${mod.color}15` }}>
                            {mod.locked ? (
                              <Lock className="w-5 h-5 text-gray-500" />
                            ) : (
                              <mod.icon className="w-5 h-5" style={{ color: mod.color }} />
                            )}
                          </div>
                          <div>
                            <h3 className="font-bold text-sm">{mod.title}</h3>
                            <p className="text-[10px] font-bold uppercase tracking-widest mt-0.5" style={{ color: mod.locked ? '#6b7280' : mod.color }}>
                              {mod.category}
                            </p>
                          </div>
                        </div>
                        {isComplete && (
                          <div className="w-7 h-7 bg-green-500/10 rounded-lg flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                          </div>
                        )}
                      </div>

                      <p className="text-xs text-gray-400 leading-relaxed mb-4 line-clamp-2">{mod.description}</p>

                      {/* Meta row */}
                      <div className="flex items-center gap-3 mb-4 text-[10px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <BookOpen className="w-3 h-3" />
                          {mod.lessons} lessons
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {mod.estimatedTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {mod.xpReward} XP
                        </span>
                        <span className="ml-auto px-2 py-0.5 rounded-full text-[9px] font-bold border" style={{
                          color: difficultyColors[mod.difficulty],
                          borderColor: `${difficultyColors[mod.difficulty]}30`,
                          backgroundColor: `${difficultyColors[mod.difficulty]}08`,
                        }}>
                          {mod.difficulty}
                        </span>
                      </div>

                      {/* Progress bar */}
                      {!mod.locked && (
                        <div className="mb-4">
                          <div className="flex justify-between text-[10px] mb-1.5">
                            <span className="text-gray-500">{mod.completedLessons}/{mod.lessons} lessons</span>
                            <span className="font-bold" style={{ color: isComplete ? '#22c55e' : mod.color }}>{progress}%</span>
                          </div>
                          <div className="h-1.5 bg-[#0A0E1A] rounded-full overflow-hidden">
                            <div className="h-full rounded-full transition-all" style={{
                              width: `${progress}%`,
                              background: isComplete ? '#22c55e' : `linear-gradient(to right, ${mod.color}, ${mod.color}cc)`,
                            }} />
                          </div>
                        </div>
                      )}

                      {/* CTA */}
                      <motion.button
                        whileHover={!mod.locked ? { scale: 1.03 } : {}}
                        whileTap={!mod.locked ? { scale: 0.97 } : {}}
                        onClick={() => {
                          if (!mod.locked && mod.id === 'phishing-101') onNavigate('email-scenario');
                        }}
                        disabled={mod.locked}
                        className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                          mod.locked
                            ? 'bg-white/[0.03] text-gray-600 cursor-not-allowed border border-white/[0.04]'
                            : isComplete
                            ? 'bg-green-500/10 text-green-400 border border-green-500/15 hover:bg-green-500/15'
                            : `text-white border hover:shadow-lg`
                        }`}
                        style={!mod.locked && !isComplete ? {
                          background: `${mod.color}15`,
                          borderColor: `${mod.color}25`,
                        } : undefined}
                      >
                        {mod.locked ? (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Locked
                          </>
                        ) : isComplete ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Review Module
                          </>
                        ) : mod.completedLessons > 0 ? (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            Continue
                            <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            Start Module
                            <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16 text-gray-500">
              <Filter className="w-10 h-10 mx-auto mb-3 opacity-40" />
              <p className="font-medium">No modules found</p>
              <p className="text-xs mt-1">Try a different category or search term</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
