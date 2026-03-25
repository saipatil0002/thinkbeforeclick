/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import BackgroundAnimation from './BackgroundAnimation';
import type { Screen, UserData, StolenData, UserStats } from './types';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import {
  EmailScenario,
  CyberCellReportPage,
  FakeBankLogin,
  FakeBankCard,
  HackedReveal,
  LessonScreen,
  CompletionScreen,
  UpiScenario,
  UpiPaymentScreen,
  UpiHackedReveal,
  UpiLessonScreen,
  UpiCompletionScreen,
} from './pages/PhishingGamePages';
import LeaderboardPage from './pages/LeaderboardPage';
import ProfilePage from './pages/ProfilePage';
import LearningPage from './pages/LearningPage';
import CyberScorePage from './pages/CyberScorePage';
import RealCaseStories from './pages/RealCaseStories';
import GotHackedGuide from './pages/GotHackedGuide';
import CyberAttackSimulationPage from './pages/CyberAttackSimulationPage';

// Components
import Navbar from './components/Navbar';

// Screens that show the shared Navbar
const NAVBAR_SCREENS: Screen[] = ['dashboard', 'leaderboard', 'profile', 'learning', 'real-case-stories', 'cyber-score'];
const NO_BACKGROUND_ANIMATION_SCREENS: Screen[] = ['fake-bank-login', 'fake-bank-card', 'upi-payment', 'cybercell-report'];
const BACK_BUTTON_SCREENS: Screen[] = [
  'email-scenario',
  'cybercell-report',
  'fake-bank-login',
  'fake-bank-card',
  'hacked-reveal',
  'lesson',
  'completion',
  'upi-payment',
  'upi-hacked-reveal',
  'upi-lesson',
  'upi-completion',
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [selectedSimulationId, setSelectedSimulationId] = useState<string>('phishing-email');
  const [user, setUser] = useState<UserData>({
    email: '',
    xp: 0,
    level: 1,
    badges: [],
  });
  const [userStats, setUserStats] = useState<UserStats>({
    scenariosPlayed: 0,
    totalScenarioXp: 0,
    safeOutcomes: 0,
    riskyOutcomes: 0,
    cyberScoreCategories: [],
  });
  const [stolenData, setStolenData] = useState<StolenData>({});
  const [upiPin, setUpiPin] = useState('');
  const [upiCompromised, setUpiCompromised] = useState(false);
  const [phishingCompromised, setPhishingCompromised] = useState(false);

  /* Handlers */

  const refreshUserStats = async (email: string) => {
    try {
      const res = await fetch(`/api/user-summary?email=${encodeURIComponent(email)}`);
      if (!res.ok) return;
      const data = await res.json();
      setUserStats({
        scenariosPlayed: data.scenariosPlayed ?? 0,
        totalScenarioXp: data.totalScenarioXp ?? 0,
        safeOutcomes: data.safeOutcomes ?? 0,
        riskyOutcomes: data.riskyOutcomes ?? 0,
        cyberScoreCategories: Array.isArray(data.cyberScoreCategories) ? data.cyberScoreCategories : [],
      });
    } catch (err) {
      console.error('User summary fetch failed', err);
    }
  };

  const handleLogin = async ({
    email,
    password,
    name,
    mode,
  }: {
    email: string;
    password: string;
    name?: string;
    mode: 'login' | 'signup';
  }) => {
    const normalizedEmail = email.trim().toLowerCase();
    try {
      const endpoint = mode === 'signup' ? '/api/signup' : '/api/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password, name }),
      });
      if (!res.ok) {
        const errPayload = await res.json().catch(() => ({}));
        return { ok: false as const, error: errPayload?.error || 'Authentication failed' };
      }
      const data = await res.json();
      setUser({
        email: data.email || normalizedEmail,
        xp: data.xp ?? 0,
        level: data.level ?? 1,
        badges: Array.isArray(data.badges) ? data.badges : [],
      });
      setUserStats({
        scenariosPlayed: data.stats?.scenariosPlayed ?? 0,
        totalScenarioXp: data.stats?.totalScenarioXp ?? 0,
        safeOutcomes: data.stats?.safeOutcomes ?? 0,
        riskyOutcomes: data.stats?.riskyOutcomes ?? 0,
        cyberScoreCategories: Array.isArray(data.stats?.cyberScoreCategories) ? data.stats.cyberScoreCategories : [],
      });
      setCurrentScreen('dashboard');
      return { ok: true as const };
    } catch (err) {
      console.error('Auth failed', err);
      return { ok: false as const, error: 'Unable to connect. Please try again.' };
    }
  };

  const handleStartScenario = (simulationId = 'phishing-email') => {
    setSelectedSimulationId(simulationId);
    setCurrentScreen('email-scenario');
  };

  const handleEmailChoice = (choice: 'click' | 'ignore' | 'report') => {
    setPhishingCompromised(choice === 'click');
    if (choice === 'click') {
      setCurrentScreen('fake-bank-login');
    } else if (choice === 'report') {
      setCurrentScreen('cybercell-report');
    } else {
      setCurrentScreen('completion');
    }
  };

  const handleBankLogin = (data: Partial<StolenData>) => {
    setStolenData((prev) => ({ ...prev, ...data }));
    setCurrentScreen('fake-bank-card');
  };

  const handleBankCard = async (data: Partial<StolenData>) => {
    const finalStolenData = { ...stolenData, ...data };
    setStolenData(finalStolenData);
    try {
      await fetch('/api/log-simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, scenario: 'phishing-email', stolenData: finalStolenData }),
      });
    } catch (err) {
      console.error('Logging failed', err);
    }
    setCurrentScreen('hacked-reveal');
  };

  const awardSimulationXp = async (xpGain: number) => {
    const normalizedEmail = user.email.trim().toLowerCase();
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, xpGain }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUser((prev) => ({ ...prev, xp: data.xp, level: data.level }));

      await fetch('/api/log-scenario-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          scenario: selectedSimulationId,
          xpGain,
          outcome: 'completed-safe',
        }),
      });
      await refreshUserStats(normalizedEmail);
    } catch (err) {
      console.error('Simulation XP update failed', err);
      setUser((prev) => ({ ...prev, xp: prev.xp + xpGain }));
    }
  };

  const awardUpiXp = async () => {
    const xpGain = upiCompromised ? 40 : 120;
    const normalizedEmail = user.email.trim().toLowerCase();
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, xpGain }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setUser((prev) => ({ ...prev, xp: data.xp, level: data.level }));

      await fetch('/api/log-scenario-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          scenario: 'upi-scam-cinematic',
          xpGain,
          outcome: upiCompromised ? 'completed-compromised' : 'completed-safe',
        }),
      });
      await refreshUserStats(normalizedEmail);
    } catch (err) {
      console.error('UPI XP update failed', err);
      setUser((prev) => ({ ...prev, xp: prev.xp + xpGain }));
    }
    setCurrentScreen('dashboard');
  };

  const handleUpiChoice = (choice: 'approve' | 'reject' | 'verify') => {
    if (choice === 'approve') {
      setUpiCompromised(true);
      setCurrentScreen('upi-payment');
      return;
    }
    setUpiCompromised(false);
    setCurrentScreen('upi-lesson');
  };

  const handleUpiPaymentSubmit = (pin: string) => {
    setUpiPin(pin);
    setCurrentScreen('upi-hacked-reveal');
  };

  const handleFinish = async () => {
    const normalizedEmail = user.email.trim().toLowerCase();
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, xpGain: 100 }),
      });
      const data = await res.json();
      setUser((prev) => ({ ...prev, xp: data.xp, level: data.level }));

      await fetch('/api/log-scenario-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: normalizedEmail,
          scenario: 'phishing-email-classic',
          xpGain: 100,
          outcome: phishingCompromised ? 'completed-compromised' : 'completed-safe',
        }),
      });
      await refreshUserStats(normalizedEmail);
    } catch (err) {
      console.error('Progress update failed', err);
      setUser((prev) => ({ ...prev, xp: prev.xp + 100 }));
    }
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setUser({ email: '', xp: 0, level: 1, badges: [] });
    setUserStats({ scenariosPlayed: 0, totalScenarioXp: 0, safeOutcomes: 0, riskyOutcomes: 0, cyberScoreCategories: [] });
    setStolenData({});
    setUpiPin('');
    setUpiCompromised(false);
    setPhishingCompromised(false);
    setCurrentScreen('login');
  };

  const handleBack = () => {
    switch (currentScreen) {
      case 'email-scenario':
        setCurrentScreen('dashboard');
        return;
      case 'fake-bank-login':
        setCurrentScreen('email-scenario');
        return;
      case 'cybercell-report':
        setCurrentScreen('email-scenario');
        return;
      case 'fake-bank-card':
        setCurrentScreen('fake-bank-login');
        return;
      case 'hacked-reveal':
        setCurrentScreen('fake-bank-card');
        return;
      case 'lesson':
        setCurrentScreen('hacked-reveal');
        return;
      case 'completion':
        setCurrentScreen(phishingCompromised ? 'lesson' : 'email-scenario');
        return;
      case 'upi-payment':
        setCurrentScreen('email-scenario');
        return;
      case 'upi-hacked-reveal':
        setCurrentScreen('upi-payment');
        return;
      case 'upi-lesson':
        setCurrentScreen(upiCompromised ? 'upi-hacked-reveal' : 'email-scenario');
        return;
      case 'upi-completion':
        setCurrentScreen('upi-lesson');
        return;
      default:
        setCurrentScreen('dashboard');
    }
  };

  /* Render current screen */

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginPage onLogin={handleLogin} />;
      case 'dashboard':
        return <DashboardPage user={user} stats={userStats} onNavigate={setCurrentScreen} onStartScenario={handleStartScenario} />;
      case 'leaderboard':
        return <LeaderboardPage user={user} />;
      case 'profile':
        return <ProfilePage user={user} />;
      case 'learning':
        return <LearningPage user={user} onNavigate={setCurrentScreen} />;
      case 'real-case-stories':
        return <RealCaseStories />;
      case 'got-hacked-guide':
        return <GotHackedGuide />;
      case 'cyber-score':
        return <CyberScorePage user={user} stats={userStats} onNavigate={setCurrentScreen} />;
      case 'email-scenario':
        if (selectedSimulationId === 'phishing-email') {
          return <EmailScenario onChoice={handleEmailChoice} />;
        }
        if (selectedSimulationId === 'upi-scam') {
          return <UpiScenario onChoice={handleUpiChoice} />;
        }
        return (
          <CyberAttackSimulationPage
            user={user}
            initialSimulationId={selectedSimulationId}
            onAwardXp={awardSimulationXp}
            onExit={() => setCurrentScreen('dashboard')}
          />
        );
      case 'cybercell-report':
        return <CyberCellReportPage onSubmit={() => setCurrentScreen('completion')} />;
      case 'upi-payment':
        return <UpiPaymentScreen onSubmit={handleUpiPaymentSubmit} />;
      case 'upi-hacked-reveal':
        return <UpiHackedReveal pin={upiPin} onNext={() => setCurrentScreen('upi-lesson')} />;
      case 'upi-lesson':
        return <UpiLessonScreen compromised={upiCompromised} onNext={() => setCurrentScreen('upi-completion')} />;
      case 'upi-completion':
        return <UpiCompletionScreen compromised={upiCompromised} onFinish={awardUpiXp} />;
      case 'fake-bank-login':
        return <FakeBankLogin onNext={handleBankLogin} />;
      case 'fake-bank-card':
        return <FakeBankCard onNext={handleBankCard} />;
      case 'hacked-reveal':
        return <HackedReveal data={stolenData} onNext={() => setCurrentScreen('lesson')} />;
      case 'lesson':
        return <LessonScreen onNext={() => setCurrentScreen('completion')} />;
      case 'completion':
        return <CompletionScreen onFinish={handleFinish} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  const showNavbar = NAVBAR_SCREENS.includes(currentScreen);
  const isInstagramSimulationScreen = currentScreen === 'email-scenario' && selectedSimulationId === 'instagram-login-scam';
  const showBackgroundAnimation = !NO_BACKGROUND_ANIMATION_SCREENS.includes(currentScreen) && !isInstagramSimulationScreen;
  const showBackButton = BACK_BUTTON_SCREENS.includes(currentScreen);

  return (
    <div className="selection:bg-[#4F8EF7]/30 min-h-screen" style={{ background: '#07091A' }}>
      {showBackgroundAnimation && <BackgroundAnimation />}
      {showBackButton && (
        <button
          onClick={handleBack}
          className="fixed top-4 left-4 z-[70] px-4 py-2 rounded-xl bg-[#131929]/90 border border-[#4F8EF7]/20 text-white text-sm font-semibold hover:bg-[#1A2238] transition"
        >
          {'< Back'}
        </button>
      )}
      {showNavbar && (
        <Navbar
          current={currentScreen}
          user={user}
          onNavigate={setCurrentScreen}
          onLogout={handleLogout}
        />
      )}
      <div key={currentScreen} className="transition-opacity duration-300 opacity-100">
        {renderScreen()}
      </div>
    </div>
  );
}
