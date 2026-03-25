import { motion } from 'motion/react';
import {
  Shield, LayoutDashboard, Trophy, User, BookOpen, Activity, LogOut, ChevronRight
} from 'lucide-react';
import type { Screen, UserData } from '../types';

const navItems: { id: Screen; label: string; icon: typeof Shield }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'real-case-stories', label: 'Real Cases', icon: BookOpen },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'learning', label: 'Modules', icon: BookOpen },
  { id: 'cyber-score', label: 'CyberScore', icon: Activity },
];

export default function Navbar({
  current,
  user,
  onNavigate,
  onLogout,
}: {
  current: Screen;
  user: UserData;
  onNavigate: (s: Screen) => void;
  onLogout: () => void;
}) {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
      className="sticky top-0 z-50 backdrop-blur-2xl bg-[#0A0E1A]/80 border-b border-[#4F8EF7]/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="relative">
            <motion.div
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 bg-[#4F8EF7] rounded-xl blur-lg"
            />
            <div className="relative bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] p-2 rounded-xl shadow-lg shadow-[#4F8EF7]/30">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-lg font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF]">
            ThinkBeforeClick
          </span>
        </motion.button>

        {/* Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const active = current === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  active
                    ? 'text-[#00D4FF] bg-[#4F8EF7]/10'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
                {active && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Right – User + Logout */}
        <div className="flex items-center gap-3">
          <motion.button
            onClick={() => onNavigate('profile')}
            whileHover={{ borderColor: 'rgba(79,142,247,0.3)' }}
            className="flex items-center gap-3 bg-[#131929] border border-[#4F8EF7]/10 rounded-2xl px-4 py-2 transition-colors duration-300"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] flex items-center justify-center text-[10px] font-bold text-white">
                {user.email.substring(0, 2).toUpperCase()}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#0A0E1A]" />
            </div>
            <div className="hidden md:block text-left">
              <p className="text-xs font-semibold text-white leading-tight">{user.email.split('@')[0]}</p>
              <p className="text-[10px] text-gray-500">Lvl {user.level} · {user.xp.toLocaleString()} XP</p>
            </div>
            <ChevronRight className="w-3 h-3 text-gray-600 hidden md:block" />
          </motion.button>

          <motion.button
            onClick={onLogout}
            whileHover={{ scale: 1.08, backgroundColor: 'rgba(255,50,50,0.1)' }}
            whileTap={{ scale: 0.92 }}
            className="p-2.5 rounded-xl transition-colors duration-200"
            title="Logout"
          >
            <LogOut className="w-4 h-4 text-gray-500" />
          </motion.button>
        </div>
      </div>

      {/* Mobile nav */}
      <div className="lg:hidden flex items-center gap-1 px-4 pb-2 overflow-x-auto scrollbar-none">
        {navItems.map((item) => {
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                active ? 'text-[#00D4FF] bg-[#4F8EF7]/10' : 'text-gray-500'
              }`}
            >
              <item.icon className="w-3.5 h-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
