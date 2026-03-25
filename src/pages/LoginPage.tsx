import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, Mail, Lock, Eye, EyeOff, User, ArrowRight, ChevronRight, TrendingUp, Award, Zap
} from 'lucide-react';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } } };
const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const fadeRight = {
  hidden: { opacity: 0, x: -40, filter: 'blur(6px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};
const scaleIn = {
  hidden: { opacity: 0, scale: 0.85, filter: 'blur(10px)' },
  visible: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function LoginPage({
  onLogin,
}: {
  onLogin: (payload: { mode: 'login' | 'signup'; email: string; password: string; name?: string }) => Promise<{ ok: boolean; error?: string }>;
}) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!password) {
      setError('Password is required.');
      return;
    }
    if (!isLogin && !name.trim()) {
      setError('Full name is required to sign up.');
      return;
    }

    setError('');
    setIsLoading(true);
    const result = await onLogin({
      mode: isLogin ? 'login' : 'signup',
      email,
      password,
      name,
    });
    setIsLoading(false);
    if (!result.ok) {
      setError(result.error || 'Authentication failed.');
    }
  };

  return (
    <div className="min-h-[100svh] text-white flex items-center lg:items-center justify-center p-4 md:p-8 lg:p-10 font-sans relative overflow-hidden">
      {/* Background glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#4F8EF7] rounded-full blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.04, 0.1, 0.04] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00D4FF] rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full border border-[#4F8EF7]/10 pointer-events-none"
      />

      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 xl:gap-20 items-center relative z-10 py-6 lg:py-0">
        {/* Left: Hero */}
        <motion.div variants={stagger} initial="hidden" animate="visible" className="space-y-10">
          {/* Logo */}
          <motion.div variants={fadeRight} className="flex items-center gap-4">
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-[#4F8EF7] rounded-2xl blur-xl opacity-40" />
              <div className="relative bg-gradient-to-br from-[#4F8EF7] to-[#00D4FF] p-3.5 rounded-2xl shadow-lg shadow-[#4F8EF7]/30">
                <Shield className="w-9 h-9 text-white" />
              </div>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] via-[#00D4FF] to-[#4F8EF7]">
              ThinkBeforeClick
            </h1>
          </motion.div>

          {/* Badge */}
          <motion.div variants={fadeUp}>
            <motion.span
              animate={{ boxShadow: ['0 0 0px rgba(79,142,247,0)', '0 0 20px rgba(79,142,247,0.3)', '0 0 0px rgba(79,142,247,0)'] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center gap-2 bg-[#4F8EF7]/10 border border-[#4F8EF7]/20 px-5 py-2.5 rounded-full text-xs font-bold text-[#4F8EF7] uppercase tracking-[0.2em]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D4FF] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4F8EF7]" />
              </span>
              Cybersecurity Awareness Platform
            </motion.span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={fadeUp} className="space-y-5">
            <h2 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
              <span className="block">Learn to spot</span>
              <span className="block">
                threats{' '}
                <span className="relative inline-block">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4F8EF7] via-[#00D4FF] to-[#4F8EF7]">
                    before
                  </span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-[#4F8EF7] to-[#00D4FF] rounded-full origin-left"
                  />
                </span>
              </span>
              <span className="block">they strike.</span>
            </h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed">
              Interactive phishing simulations that teach you how hackers think — so you stay one step ahead.
            </p>
          </motion.div>

          {/* Feature pills */}
          <motion.div variants={stagger} className="grid gap-3">
            {[
              { icon: Shield, title: 'Live Attack Simulations', desc: 'Experience real-world phishing in a safe sandbox', color: '#4F8EF7' },
              { icon: TrendingUp, title: 'Skill Progression', desc: 'Level up from Novice to Security Expert', color: '#00D4FF' },
              { icon: Award, title: 'Earn Badges & XP', desc: 'Track achievements across all challenges', color: '#a855f7' },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeRight}
                whileHover={{ x: 8, backgroundColor: 'rgba(19,25,41,0.9)' }}
                className="flex items-center gap-5 bg-[#131929]/60 backdrop-blur-md p-5 rounded-2xl border border-[#4F8EF7]/10 hover:border-[#4F8EF7]/25 transition-all cursor-default group"
              >
                <div className="p-3 rounded-xl" style={{ backgroundColor: `${item.color}15` }}>
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <div>
                  <h4 className="font-bold text-[15px] group-hover:text-[#00D4FF] transition-colors">{item.title}</h4>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 ml-auto opacity-0 group-hover:opacity-100 transition-all" />
              </motion.div>
            ))}
          </motion.div>

          {/* Social proof */}
          <motion.div variants={fadeUp} className="flex items-center gap-6 pt-2">
            <div className="flex -space-x-3">
              {['bg-[#4F8EF7]', 'bg-[#00D4FF]', 'bg-purple-500', 'bg-pink-500'].map((bg, i) => (
                <div key={i} className={`w-9 h-9 rounded-full ${bg} border-2 border-[#0A0E1A] flex items-center justify-center text-[10px] font-bold`}>
                  {['AB', 'CD', 'EF', 'GH'][i]}
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">2,400+ users trained</p>
              <p className="text-xs text-gray-500">Join the cybersecurity community</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Login Card */}
        <motion.div variants={scaleIn} initial="hidden" animate="visible" className="relative">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#4F8EF7]/20 via-[#00D4FF]/10 to-[#4F8EF7]/20 rounded-[44px] blur-2xl opacity-60" />

          <div className="relative z-20 bg-white p-6 sm:p-8 md:p-10 rounded-[32px] sm:rounded-[40px] border-2 border-gray-200 shadow-2xl shadow-black/15 text-gray-900">
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-blue-100 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-cyan-100 rounded-full blur-2xl pointer-events-none" />

            <div className="relative mb-6">
              <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900">Welcome back</h3>
              <p className="text-sm text-gray-600 mt-1">Sign in to continue your cybersecurity training journey.</p>
            </div>

            {/* Tab Switcher */}
            <div className="flex p-1.5 bg-gray-100 rounded-2xl mb-8">
              <button
                onClick={() => {
                  setIsLogin(true);
                  setError('');
                }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${
                  isLogin
                    ? 'bg-gradient-to-r from-[#4F8EF7] to-[#4F8EF7]/80 text-white shadow-lg shadow-[#4F8EF7]/20'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsLogin(false);
                  setError('');
                }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${
                  !isLogin
                    ? 'bg-gradient-to-r from-[#4F8EF7] to-[#4F8EF7]/80 text-white shadow-lg shadow-[#4F8EF7]/20'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Sign Up
              </button>
            </div>

            <div className="space-y-5">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-2"
                  >
                    <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#4F8EF7] transition-colors" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-white border border-gray-300 rounded-2xl py-4 pl-12 pr-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4F8EF7]/30 focus:border-[#4F8EF7] transition-all placeholder:text-gray-500"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#4F8EF7] transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full bg-white border border-gray-300 rounded-2xl py-4 pl-12 pr-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4F8EF7]/30 focus:border-[#4F8EF7] transition-all placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#4F8EF7] transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white border border-gray-300 rounded-2xl py-4 pl-12 pr-12 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#4F8EF7]/30 focus:border-[#4F8EF7] transition-all placeholder:text-gray-500"
                  />
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-5 h-5 rounded-md border border-gray-300 bg-white flex items-center justify-center group-hover:border-[#4F8EF7] transition-colors" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <a href="#" className="text-[#4F8EF7] hover:text-[#00D4FF] font-bold transition-colors">
                  Forgot password?
                </a>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              )}

              {/* CTA */}
              <motion.button
                onClick={handleSubmit}
                disabled={isLoading}
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(79,142,247,0.4)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full relative bg-gradient-to-r from-[#4F8EF7] via-[#4F8EF7] to-[#00D4FF] py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-[#4F8EF7]/25 overflow-hidden"
              >
                <motion.div
                  animate={{ x: ['-150%', '150%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12"
                />
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full"
                  />
                ) : (
                  <span className="relative flex items-center gap-3">
                    {isLogin ? 'Login to Platform' : 'Create Account'}
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </motion.button>

              <p className="text-center text-xs text-gray-500 flex items-center justify-center gap-2 pt-1">
                <Lock className="w-3 h-3" />
                Your data is encrypted with military-grade security
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
