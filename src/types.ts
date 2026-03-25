export type Screen =
  | 'login'
  | 'dashboard'
  | 'leaderboard'
  | 'profile'
  | 'learning'
  | 'real-case-stories'
  | 'got-hacked-guide'
  | 'cyber-score'
  | 'email-scenario'
  | 'cybercell-report'
  | 'upi-scenario'
  | 'upi-payment'
  | 'upi-hacked-reveal'
  | 'upi-lesson'
  | 'upi-completion'
  | 'fake-bank-login'
  | 'fake-bank-card'
  | 'hacked-reveal'
  | 'lesson'
  | 'completion';

export interface UserData {
  email: string;
  xp: number;
  level: number;
  badges: string[];
}

export interface CyberScoreCategory {
  key: 'phishing-awareness' | 'web-safety' | 'password-hygiene' | 'network-security' | 'device-security' | 'privacy-practices';
  name: string;
  score: number;
  maxScore: number;
  color: string;
  tips: string[];
}

export interface UserStats {
  scenariosPlayed: number;
  totalScenarioXp: number;
  safeOutcomes: number;
  riskyOutcomes: number;
  cyberScoreCategories: CyberScoreCategory[];
}

export interface StolenData {
  username?: string;
  password?: string;
  cardholderName?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  atmPin?: string;
}
