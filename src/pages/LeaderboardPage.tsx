import { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, TrendingUp, Medal, Crown, Flame, ArrowUpRight, ArrowDownRight, Minus, Search, ChevronDown } from 'lucide-react';
import type { UserData } from '../types';

const fadeUp = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 0.61, 0.36, 1] } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } };

const allPlayers = [
  { name: 'CyberNinja', xp: 4850, level: 5, streak: 12, change: 'up', badges: 8 },
  { name: 'SecurityPro', xp: 4200, level: 5, streak: 9, change: 'up', badges: 7 },
  { name: 'EthicalHkr', xp: 3850, level: 4, streak: 7, change: 'same', badges: 6 },
  { name: 'PhishFinder', xp: 3400, level: 4, streak: 5, change: 'up', badges: 5 },
  { name: 'NetGuard', xp: 3100, level: 3, streak: 4, change: 'down', badges: 5 },
  { name: 'DataShield', xp: 2800, level: 3, streak: 6, change: 'up', badges: 4 },
  { name: 'ZeroDay', xp: 2500, level: 3, streak: 3, change: 'down', badges: 4 },
  { name: 'MalwareHnt', xp: 2200, level: 2, streak: 2, change: 'same', badges: 3 },
  { name: 'CryptKeeper', xp: 1900, level: 2, streak: 1, change: 'up', badges: 3 },
  { name: 'FirewallX', xp: 1600, level: 2, streak: 4, change: 'up', badges: 2 },
];

export default function LeaderboardPage({ user }: { user: UserData }) {
  const [filter, setFilter] = useState<'all-time' | 'weekly' | 'monthly'>('all-time');
  const [search, setSearch] = useState('');

  const top3 = allPlayers.slice(0, 3);
  const medals = ['🥇', '🥈', '🥉'];
  const podiumColors = ['from-amber-400 to-yellow-600', 'from-gray-300 to-gray-500', 'from-orange-400 to-amber-600'];
  const podiumHeights = ['h-36', 'h-28', 'h-24'];
  const podiumOrder = [1, 0, 2]; // 2nd, 1st, 3rd

  const userInList = allPlayers.find(p => p.name.toLowerCase() === user.email.split('@')[0].toLowerCase());
  const userRank = userInList ? allPlayers.indexOf(userInList) + 1 : allPlayers.length + 1;

  const filtered = allPlayers.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen text-white font-sans relative z-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-8">
          {/* Header */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF]">Leaderboard</span>
              </h1>
              <p className="text-gray-400 text-sm mt-1">See how you rank against other cyber defenders</p>
            </div>
            <div className="flex items-center gap-2">
              {(['all-time', 'monthly', 'weekly'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                    filter === f
                      ? 'bg-[#4F8EF7] text-white shadow-lg shadow-[#4F8EF7]/25'
                      : 'bg-[#131929] text-gray-400 border border-[#4F8EF7]/8 hover:border-[#4F8EF7]/20'
                  }`}
                >
                  {f.replace('-', ' ')}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Podium */}
          <motion.div variants={fadeUp} className="relative bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl p-8 overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.08, 0.03] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#4F8EF7] rounded-full blur-[120px] pointer-events-none"
            />
            <div className="relative z-10 flex items-end justify-center gap-4 sm:gap-8 pt-8">
              {podiumOrder.map((idx) => {
                const player = top3[idx];
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + idx * 0.15, duration: 0.6 }}
                    className="flex flex-col items-center"
                  >
                    {/* Avatar */}
                    <div className="relative mb-3">
                      {idx === 0 && (
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -top-6 left-1/2 -translate-x-1/2"
                        >
                          <Crown className="w-6 h-6 text-amber-400" />
                        </motion.div>
                      )}
                      <motion.div
                        animate={idx === 0 ? { boxShadow: ['0 0 0px rgba(251,191,36,0)', '0 0 30px rgba(251,191,36,0.4)', '0 0 0px rgba(251,191,36,0)'] } : {}}
                        transition={{ duration: 3, repeat: Infinity }}
                        className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${podiumColors[idx]} flex items-center justify-center text-lg sm:text-xl font-bold text-white shadow-xl`}
                      >
                        {player.name.substring(0, 2).toUpperCase()}
                      </motion.div>
                      <span className="absolute -bottom-1 -right-1 text-xl">{medals[idx]}</span>
                    </div>
                    <p className="font-bold text-sm sm:text-base">{player.name}</p>
                    <p className="text-[#00D4FF] text-xs font-bold">{player.xp.toLocaleString()} XP</p>
                    {/* Podium bar */}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.6 }}
                      className={`${podiumHeights[idx]} w-20 sm:w-28 mt-4 rounded-t-2xl bg-gradient-to-t ${podiumColors[idx]} bg-opacity-20 flex items-center justify-center`}
                      style={{ background: `linear-gradient(to top, rgba(79,142,247,${idx === 0 ? 0.3 : idx === 1 ? 0.2 : 0.15}), transparent)` }}
                    >
                      <span className="text-2xl sm:text-3xl font-black text-white/60">#{idx + 1}</span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Your Rank */}
          <motion.div variants={fadeUp} className="bg-gradient-to-r from-[#4F8EF7]/10 to-[#00D4FF]/5 border border-[#4F8EF7]/15 rounded-2xl p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] flex items-center justify-center text-sm font-bold">
                {user.email.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="font-bold text-[#00D4FF]">{user.email.split('@')[0]} <span className="text-gray-500 text-xs">(You)</span></p>
                <p className="text-xs text-gray-400">Rank #{userRank} · Level {user.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold">{user.xp.toLocaleString()}</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">XP</p>
            </div>
          </motion.div>

          {/* Search */}
          <motion.div variants={fadeUp} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search players..."
              className="w-full bg-[#131929] border border-[#4F8EF7]/10 rounded-2xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[#4F8EF7]/40 text-sm placeholder:text-gray-600"
            />
          </motion.div>

          {/* Rankings Table */}
          <motion.div variants={fadeUp} className="bg-[#131929]/70 border border-[#4F8EF7]/10 rounded-3xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-[#4F8EF7]/8 text-[10px] font-bold uppercase tracking-widest text-gray-500">
              <span className="col-span-1">Rank</span>
              <span className="col-span-4">Player</span>
              <span className="col-span-2 text-center">Level</span>
              <span className="col-span-2 text-center">Streak</span>
              <span className="col-span-1 text-center">Badges</span>
              <span className="col-span-2 text-right">XP</span>
            </div>
            {/* Rows */}
            {filtered.map((player, i) => {
              const isCurrentUser = player.name.toLowerCase() === user.email.split('@')[0].toLowerCase();
              return (
                <motion.div
                  key={player.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  whileHover={{ backgroundColor: 'rgba(79,142,247,0.06)' }}
                  className={`grid grid-cols-12 gap-4 px-6 py-4 items-center border-b border-white/[0.02] transition-colors ${
                    isCurrentUser ? 'bg-[#4F8EF7]/[0.06]' : ''
                  }`}
                >
                  <span className="col-span-1 font-bold text-gray-400 tabular-nums">#{i + 1}</span>
                  <div className="col-span-4 flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      i < 3 ? 'bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF]' : 'bg-white/[0.06]'
                    }`}>
                      {player.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <span className={`text-sm font-semibold ${isCurrentUser ? 'text-[#00D4FF]' : ''}`}>
                        {player.name} {isCurrentUser && <span className="text-[10px] text-gray-500">(You)</span>}
                      </span>
                    </div>
                  </div>
                  <span className="col-span-2 text-center text-sm font-semibold">{player.level}</span>
                  <div className="col-span-2 flex items-center justify-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    <span className="text-sm font-semibold">{player.streak}d</span>
                  </div>
                  <span className="col-span-1 text-center text-sm font-semibold">{player.badges}</span>
                  <div className="col-span-2 flex items-center justify-end gap-2">
                    <span className="text-sm font-bold tabular-nums">{player.xp.toLocaleString()}</span>
                    {player.change === 'up' && <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />}
                    {player.change === 'down' && <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />}
                    {player.change === 'same' && <Minus className="w-3.5 h-3.5 text-gray-500" />}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
