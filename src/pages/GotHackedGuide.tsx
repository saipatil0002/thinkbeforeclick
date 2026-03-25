import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ChevronDown,
  ExternalLink,
  Phone,
  Shield,
  Lock,
  FileCheck,
  Eye,
  DollarSign,
  Smartphone,
  Copy,
  BookOpen,
  ArrowRight,
  X,
  ArrowLeft,
} from 'lucide-react';

interface StepData {
  id: number;
  title: string;
  timeframe: string;
  urgency: 'URGENT' | 'Important' | 'Soon';
  actions: Array<{
    id: string;
    text: string;
    completed: boolean;
  }>;
  tips?: string;
  link?: { text: string; url: string };
}

interface ScamType {
  id: string;
  name: string;
  icon: string;
  description: string;
  redFlags: string[];
  reportingSteps: string[];
  category: 'Banking' | 'Social' | 'Job' | 'Romance' | 'E-commerce' | 'Investment' | 'Tech Support' | 'Other';
}

const GotHackedGuide: React.FC = () => {
  const [currentView, setCurrentView] = useState<'main' | 'cybercrime' | 'scams'>('main');
  const [selectedScamType, setSelectedScamType] = useState<ScamType | null>(null);
  const [steps, setSteps] = useState<StepData[]>([
    {
      id: 1,
      title: 'STOP USING THE DEVICE',
      timeframe: '0-5 minutes',
      urgency: 'URGENT',
      actions: [
        { id: 'a1', text: "Don't enter any passwords", completed: false },
        { id: 'a2', text: "Don't click any links", completed: false },
        { id: 'a3', text: 'Disconnect WiFi (optional but safer)', completed: false },
      ],
    },
    {
      id: 2,
      title: 'ALERT YOUR BANK',
      timeframe: 'Next 5 minutes',
      urgency: 'URGENT',
      actions: [
        { id: 'b1', text: 'Call bank customer care', completed: false },
        { id: 'b2', text: 'Tell them: "My UPI/Card is compromised"', completed: false },
        { id: 'b3', text: 'Request: Block card + freeze account', completed: false },
        { id: 'b4', text: 'Write down complaint reference number', completed: false },
      ],
    },
    {
      id: 3,
      title: 'CHANGE PASSWORDS',
      timeframe: 'From safe device, 15 mins',
      urgency: 'URGENT',
      actions: [
        { id: 'c1', text: 'Use phone of trusted person', completed: false },
        { id: 'c2', text: 'Change email password FIRST', completed: false },
        { id: 'c3', text: 'Change bank password', completed: false },
        { id: 'c4', text: 'Change social media passwords', completed: false },
      ],
      tips: 'Use 16+ characters, mix symbols/numbers/letters',
    },
    {
      id: 4,
      title: 'FILE POLICE COMPLAINT',
      timeframe: 'Same day, 30 mins',
      urgency: 'Important',
      actions: [
        { id: 'd1', text: 'Go to cybercrime.gov.in', completed: false },
        { id: 'd2', text: 'Upload screenshots/evidence', completed: false },
        { id: 'd3', text: 'Get: FIR number (very important!)', completed: false },
      ],
      link: { text: 'Open cybercrime.gov.in', url: 'https://www.cybercrime.gov.in' },
    },
    {
      id: 5,
      title: 'MONITOR ACCOUNTS',
      timeframe: 'Next 30 days',
      urgency: 'Important',
      actions: [
        { id: 'e1', text: 'Check bank transactions DAILY', completed: false },
        { id: 'e2', text: 'Check email login history', completed: false },
        { id: 'e3', text: 'Check social media access', completed: false },
        { id: 'e4', text: 'Set banking alerts on', completed: false },
      ],
    },
    {
      id: 6,
      title: 'RECOVER LOST MONEY',
      timeframe: 'Days 1-30',
      urgency: 'Important',
      actions: [
        { id: 'f1', text: 'Contact NEFT/RTGS department', completed: false },
        { id: 'f2', text: 'Provide FIR + complaint reference', completed: false },
      ],
      tips: 'Success rate: 60% if reported within 24-48 hours',
    },
    {
      id: 7,
      title: 'SECURE YOUR DEVICE',
      timeframe: 'Days 2-3',
      urgency: 'Soon',
      actions: [
        { id: 'g1', text: 'Run antivirus scan (if Windows)', completed: false },
        { id: 'g2', text: 'Update all apps + OS', completed: false },
        { id: 'g3', text: 'Consider factory reset (if Android malware suspected)', completed: false },
      ],
    },
  ]);

  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([1]));

  const scamTypes: ScamType[] = [
    {
      id: 'upi-fraud',
      name: '💰 UPI Payment Fraud',
      icon: '💰',
      description: 'Unauthorized UPI payments made from your account',
      category: 'Banking',
      redFlags: ['Unexpected OTP requests', 'Money transferred without your action', 'Unfamiliar UPI IDs used'],
      reportingSteps: [
        '1️⃣ Go to cybercrime.gov.in → Register Complaint → "Online Banking Fraud"',
        '2️⃣ Fill: Transaction ID, amount transferred, date & time',
        '3️⃣ Attach: Payment proof, bank SMS alerts, account statement screensho',
        '4️⃣ Mention: Platform used (PhonePe/Google Pay/Paytm)',
        '5️⃣ Upload: FIR copy from your bank',
        '6️⃣ Get: Complaint reference number (save this!)',
      ],
    },
    {
      id: 'otp-scam',
      name: '🔐 OTP/Password Sharing Scam',
      icon: '🔐',
      description: 'Shared OTP or password with someone pretending to be bank',
      category: 'Banking',
      redFlags: ['Caller claimed to verify your account', 'Asked for OTP via phone call', 'Link looked very official'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Phishing / Social Engineering"',
        'Provide: Phone number that called, exact SMS/email text received',
        'Upload: Screenshots of suspicious link or email',
        'List: All accounts you think are compromised',
        'Note: Who did they pretend to be (Bank? Government?)',
      ],
    },
    {
      id: 'phishing',
      name: '🎣 Phishing (Fake Website)',
      icon: '🎣',
      description: 'Fake login page or email that looked like official bank',
      category: 'Banking',
      redFlags: ['URL slightly different (5bi.com vs sbi.com)', 'Grammar mistakes in email', 'Urgent "click now" message'],
      reportingSteps: [
        'Screenshot the fake website URL BEFORE closing it',
        'Go to cybercrime.gov.in → "Phishing"',
        'Provide: Exact fake URL, sender email address, date received',
        'Upload: Full email screenshot or page screenshot',
        'Describe: Did you enter your password? What data did you share?',
      ],
    },
    {
      id: 'fake-loan',
      name: '💳 Fake Loan/Credit Scam',
      icon: '💳',
      description: 'Promised instant loan without documents or took advance fees',
      category: 'Investment',
      redFlags: ['No eligibility check needed', 'Advance fees required upfront', 'Guaranteed approval', 'Unsolicited phonecalls'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Loan Fraud"',
        'Provide contact numbers and email addresses of scammer',
        'Upload: Screenshots of calls/SMS, payment receipt proof',
        'Mention: How you found them (App? Website? SMS?)',
        'List: Personal info you shared (Aadhaar? PAN?)',
      ],
    },
    {
      id: 'job-fraud',
      name: '💼 Fake Job Offer Scam',
      icon: '💼',
      description: 'Job offer with advance payment for training or documents',
      category: 'Job',
      redFlags: ['No formal video interview', 'Payment required upfront', 'Only WhatsApp communication', 'Salary sounds too good'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Employment Fraud"',
        'Provide: Company name claimed, contact person, platform used',
        'Upload: Job posting screenshots, payment proof, all chat messages',
        'Mention: Amount paid and how you paid (UPI? Bank?)',
        'List: What personal documents you shared',
      ],
    },
    {
      id: 'romance-scam',
      name: '💔 Romance/Dating Scam',
      icon: '💔',
      description: 'Fake romantic interest asking for money or personal info',
      category: 'Romance',
      redFlags: ["Won't agree to meet in person", 'Suddenly needs emergency money', 'Talks about business investment', 'Story keeps changing'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Romance Fraud"',
        'Provide: Dating profile link or screenshot',
        'Upload: ALL chat conversations, photos they sent you',
        'Note: These photos are likely stolen from someone else',
        'Describe: What money/info they asked for and amounts',
      ],
    },
    {
      id: 'ecommerce-scam',
      name: '🛒 E-commerce/Online Shopping Fraud',
      icon: '🛒',
      description: 'Product not delivered, wrong item received, or payment issues',
      category: 'E-commerce',
      redFlags: ['Price much lower than elsewhere', 'Pay via WhatsApp or direct transfer', 'No order confirmation email', 'No returns allowed'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "E-commerce Fraud"',
        'Provide: Website URL, order ID, seller contact info',
        'Upload: Product listing screenshots, payment proof',
        'Upload: All chat exchanges with seller',
        'Mention: Amount paid and delivery address given',
      ],
    },
    {
      id: 'investment-scam',
      name: '📈 Fake Investment/Stock Scam',
      icon: '📈',
      description: 'Promised high returns from stocks, crypto, or commodities',
      category: 'Investment',
      redFlags: ['Guaranteed returns promised', 'Telegram/WhatsApp group invites', 'Pressure to invest quick', 'Fake celebrity endorsements'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Online Fraud / Investment Scam"',
        'Provide: Trading app/website name, Telegram group links',
        'Upload: Platform screenshots, payment receipts',
        'Mention: Total amount invested, returns promised',
        'Save: Cryptocurrency wallet addresses (traceable on blockchain)',
      ],
    },
    {
      id: 'sim-swap',
      name: '📱 SIM Swap/Telecom Fraud',
      icon: '📱',
      description: 'Hacker got duplicate SIM card on your phone number',
      category: 'Banking',
      redFlags: ['Calls suddenly drop/disconnect', "Can't call or receive calls", 'OTPs arriving for unknown accounts', 'Friends say they cannot reach you'],
      reportingSteps: [
        'FILE FIR IMMEDIATELY at your local police station',
        'Go to cybercrime.gov.in → "SIM Swap / Telecom Fraud"',
        'File complaint with your telecom provider (Jio/Airtel/Vi)',
        'Upload: ID proof, bank statements showing unauthorized access',
        'Provide: Exact date/time when you lost network',
      ],
    },
    {
      id: 'credit-card-fraud',
      name: '💳 Credit Card Fraud',
      icon: '💳',
      description: 'Unauthorized charges appearing on your credit card',
      category: 'Banking',
      redFlags: ['Charges from merchants you never visited', 'International transactions you never made', 'Card not physically lost but charged'],
      reportingSteps: [
        'CALL YOUR BANK IMMEDIATELY - block the card',
        'Go to cybercrime.gov.in → "Credit Card Fraud"',
        'Provide: Card last 4 digits, transaction date, merchant name',
        'Upload: Bank statement screenshot, card photos (front/back)',
        'Describe: When did you notice? How could it have happened?',
      ],
    },
    {
      id: 'sms-phishing',
      name: '📨 SMS Phishing (Smishing)',
      icon: '📨',
      description: 'Malicious SMS with link claiming bank issue or prize won',
      category: 'Banking',
      redFlags: ['Link looks official but URL is suspicious', 'Message says urgent action needed', 'Sender ID looks fake'],
      reportingSteps: [
        'DO NOT click the link in the SMS',
        'Go to cybercrime.gov.in → "Phishing"',
        'Save: Exact SMS text, sender number/ID, date & time received',
        'Upload: Screenshot of the SMS message',
        'Tell them: Did you click? What information did you enter?',
      ],
    },
    {
      id: 'whatsapp-scam',
      name: '💬 WhatsApp/Telegram Account Takeover',
      icon: '💬',
      description: 'Your WhatsApp hacked or someone impersonates you',
      category: 'Social',
      redFlags: ['Account logged in from device you do not have', 'Friends getting messages from you asking for money', 'Cannot login to your own account'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Hacking / Account Takeover"',
        'Go to WhatsApp Settings → Account → Security Notifications',
        'ENABLE: Two-Step Verification immediately',
        'Upload: Screenshots of unauthorized login alerts',
        'Mention: Friends that received fake messages from your account',
      ],
    },
    {
      id: 'social-media-hack',
      name: '📸 Facebook/Instagram Account Hacking',
      icon: '📸',
      description: 'Your social media account hacked and used to run scams',
      category: 'Social',
      redFlags: ['Cannot login anymore', 'Friends getting scam messages from you', 'Email linked to account changed', 'Phone number updated'],
      reportingSteps: [
        'Go to meta.com (Facebook/Instagram account recovery page)',
        'Click "Forgot Password" and use "Did not own this account" option',
        'Go to cybercrime.gov.in → "Social Media Account Hacking"',
        'Upload: ID proof, screenshots of your hacked posts, friends messages',
        'Explain: When account was hacked and what scams ran from it',
      ],
    },
    {
      id: 'email-hack',
      name: '📧 Email Account Hacking (Gmail/Outlook)',
      icon: '📧',
      description: 'Email account compromised and used to reset other accounts',
      category: 'Tech Support',
      redFlags: ['Cannot login to email', 'Recovery email address changed', 'Recovery phone number changed', 'Login from unknown locations'],
      reportingSteps: [
        'Go to myaccount.google.com → Security → Recent devices',
        'Log out from ALL devices immediately',
        'Change password from a DIFFERENT safe device',
        'Go to cybercrime.gov.in → "Email Account Hacking"',
        'Upload: Screenshots of unauthorized login locations and IP addresses',
      ],
    },
    {
      id: 'cryptoscam',
      name: '₿ Cryptocurrency/Bitcoin Scam',
      icon: '₿',
      description: 'Promised high returns from cryptocurrency or pump & dump',
      category: 'Investment',
      redFlags: ['Telegram/Discord group with "trading signals"', 'Bot sending trading tips', 'Fake celebrity/influencer endorsements', 'Screenshots of profits'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Cryptocurrency Fraud"',
        'Provide: Cryptocurrency wallet addresses (blockchain traceable)',
        'Upload: Chat group screenshots, trading app screenshots',
        'Mention: Amount invested, platform/exchange name used',
        'Save: Transaction hash numbers from blockchain',
      ],
    },
    {
      id: 'tech-support-scam',
      name: '🛠️ Tech Support Scam',
      icon: '🛠️',
      description: 'Pop-up claiming virus and asking to call support number',
      category: 'Tech Support',
      redFlags: ['Random pop-up says you have virus', 'Fake Microsoft/Apple logo', 'Pressure to call "support" immediately', 'Asks for credit card'],
      reportingSteps: [
        'DO NOT call the number on the pop-up',
        'Go to cybercrime.gov.in → "Tech Support Fraud"',
        'Provide: Screenshot of pop-up, support phone number shown, website URL',
        'Upload: Full screenshare of malicious pop-up with timestamp',
        'Tell them: Did you call? What access did you give them?',
      ],
    },
    {
      id: 'seo-scam',
      name: '🌐 SEO/Website Promotion Scam',
      icon: '🌐',
      description: 'Company promised to improve your website ranking or sales',
      category: 'Other',
      redFlags: ['Unsolicited calls or emails', 'Vague promises about results', 'Payment required upfront', 'No portfolio or examples shown'],
      reportingSteps: [
        'Go to cybercrime.gov.in → "Service Fraud"',
        'Provide: Company name, contact person name, phone number',
        'Upload: Email chains, payment receipts, service promises',
        'Mention: Services promised vs what was actually delivered',
      ],
    },
    {
      id: 'gov-impersonation',
      name: '🏛️ Government Impersonation Scam',
      icon: '🏛️',
      description: 'Caller claiming to be from Tax, Police, or Government agency',
      category: 'Other',
      redFlags: ['Threat of arrest or legal action', 'Demands payment for "taxes owed"', 'Says you are a suspect', 'Asks personal info over phone'],
      reportingSteps: [
        'Hang up IMMEDIATELY - official government will never call demanding money',
        'Go to cybercrime.gov.in → "Impersonation / Government Fraud"',
        'Provide: Phone number that called, exact threatening dialogue',
        'Upload: Call recording if legal in your state',
        'Mention: Which government agency they impersonated (Tax/Police/CBI)',
      ],
    },
    {
      id: 'gift-card-scam',
      name: '🎁 Gift Card Scam',
      icon: '🎁',
      description: 'You sent gift cards to scammer thinking it is for prize or refund',
      category: 'Other',
      redFlags: ['Prize you never entered for', 'Refund process requires gift cards', 'Caller creates urgency/pressure', 'Asks for photo of card code'],
      reportingSteps: [
        'IMMEDIATELY contact the gift card company (Amazon/Google Play/iTunes)',
        'Go to cybercrime.gov.in → "Gift Card Fraud"',
        'Provide: Gift card type, amount, retailer name',
        'Upload: Screenshots of communication with scammer',
        'Ask company to suspend/recover the card urgently',
      ],
    },
    {
      id: 'deepfake-scam',
      name: '🎬 Deepfake Video Call Scam',
      icon: '🎬',
      description: 'Video call from "friend/family" asking for money (AI deepfake)',
      category: 'Romance',
      redFlags: ['Unusual/jerky movements noticeable', 'Audio slightly delayed', 'Person never looks directly at camera', 'Emergency money needed'],
      reportingSteps: [
        'Verify by calling person from known phone number',
        'Go to cybercrime.gov.in → "Deepfake / AI Fraud"',
        'Upload: Video recording of the suspicious call',
        'Upload: Screenshots of money request message',
        'Describe: What looked fake or unusual in their appearance',
      ],
    },
    {
      id: 'malware-scam',
      name: '🦠 Malware / Suspicious App Scam',
      icon: '🦠',
      description: 'Downloaded malicious app or file that compromised your device',
      category: 'Tech Support',
      redFlags: ['App not from Google Play or App Store', 'Requires unusual permissions', 'Phone battery drains very fast', 'Unexpected charges appear'],
      reportingSteps: [
        'IMMEDIATELY uninstall the suspicious app',
        'Go to cybercrime.gov.in → "Malware / Hacking"',
        'Provide: App name, where you downloaded it, download date',
        'Upload: Screenshots of app permissions it asked for',
        'Describe: What happened to your device after installing',
      ],
    },
    {
      id: 'lottery-scam',
      name: '🎰 Lottery / Prize Scam',
      icon: '🎰',
      description: 'You won a lottery you never entered by paying claim fee',
      category: 'Other',
      redFlags: ['You never entered any lottery', 'Fee required to "claim" prize', 'Pressure to act fast', 'Prize details are vague'],
      reportingSteps: [
        'DO NOT send any money',
        'Go to cybercrime.gov.in → "Lottery Fraud"',
        'Provide: Lottery name, communication received (email/SMS/call)',
        'Upload: Full email/message screenshots with sender details',
        'Tell them: Who contacted you and amount of money asked for',
      ],
    },
  ];

  const toggleStep = (stepId: number) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId);
    } else {
      newExpanded.add(stepId);
    }
    setExpandedSteps(newExpanded);
  };

  const toggleAction = (stepId: number, actionId: string) => {
    setSteps(
      steps.map((step) =>
        step.id === stepId
          ? {
              ...step,
              actions: step.actions.map((action) =>
                action.id === actionId ? { ...action, completed: !action.completed } : action
              ),
            }
          : step
      )
    );
  };

  const completedCount = steps.reduce(
    (count, step) => count + step.actions.filter((a) => a.completed).length,
    0
  );
  const totalCount = steps.reduce((count, step) => count + step.actions.length, 0);
  const progressPercentage = (completedCount / totalCount) * 100;

  const bankNumbers = [
    { name: 'HDFC Bank', number: '1800-270-3333' },
    { name: 'SBI', number: '1800-1800-1111' },
    { name: 'ICICI Bank', number: '1800-889-1111' },
    { name: 'Axis Bank', number: '1860-500-5555' },
    { name: 'Kotak Mahindra', number: '1800-274-8787' },
    { name: 'HDFC AEPS', number: '1800-270-3333' },
  ];

  // Scam Types View
  if (currentView === 'scams' && !selectedScamType) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-[#0A0E1E] to-[#0F1A3E] text-white p-4 md:p-8 flex flex-col">
        <div className="max-w-6xl mx-auto w-full flex-1">
          <button
            onClick={() => setCurrentView('main')}
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Emergency Guide
          </button>

          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-cyan-400 mb-2">20+ Types of Scams</h1>
            <p className="text-gray-300">Find your scam type and get reporting steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scamTypes.map((scam, idx) => (
              <button
                key={scam.id}
                onClick={() => setSelectedScamType(scam)}
                className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-500/40 rounded-lg p-4 hover:from-cyan-500/30 hover:to-blue-500/30 transition-all text-left group"
              >
                <div className="text-3xl mb-2">{scam.icon}</div>
                <h3 className="font-bold text-cyan-400 text-sm mb-1">{scam.name}</h3>
                <p className="text-xs text-gray-400 group-hover:text-gray-300">{scam.description}</p>
                <p className="text-xs text-purple-400 mt-2">View Guide →</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Selected Scam Type View
  if (selectedScamType) {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-[#0A0E1E] to-[#0F1A3E] text-white p-4 md:p-8 flex flex-col">
        <div className="max-w-4xl mx-auto w-full flex-1">
          <button
            onClick={() => setSelectedScamType(null)}
            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Scam Types
          </button>

          <div className="space-y-6">
            {/* Header */}
            <div className="bg-blue-500/10 border-2 border-blue-500/40 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="text-5xl">{selectedScamType.icon}</div>
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-cyan-400 mb-2">{selectedScamType.name}</h1>
                  <p className="text-gray-300 mb-3">{selectedScamType.description}</p>
                  <div className="inline-block px-3 py-1 bg-blue-500/30 border border-blue-500/50 rounded-full text-sm text-blue-300">
                    Category: {selectedScamType.category}
                  </div>
                </div>
              </div>
            </div>

            {/* Red Flags */}
            <div className="bg-red-500/10 border-2 border-red-500/40 rounded-lg p-6">
              <h2 className="text-xl font-bold text-red-400 mb-4">🚩 Red Flags to Watch For:</h2>
              <ul className="space-y-2">
                {selectedScamType.redFlags.map((flag, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <span className="text-red-400 font-bold flex-shrink-0">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reporting Steps */}
            <div className="bg-cyan-500/10 border-2 border-cyan-500/40 rounded-lg p-6">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">📋 How to Report on Cybercrime.gov.in:</h2>
              <div className="space-y-3">
                {selectedScamType.reportingSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="min-w-fit">
                      <div className="w-8 h-8 rounded-full bg-cyan-500/30 border border-cyan-500 flex items-center justify-center text-cyan-400 font-bold text-xs flex-shrink-0">
                        {idx + 1}
                      </div>
                    </div>
                    <p className="text-gray-300 pt-0.5 text-sm">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://www.cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-bold text-lg hover:from-cyan-600 hover:to-blue-600 transition-all text-white"
            >
              Go to Cybercrime Portal Now
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Main View
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#0A0E1E] to-[#0F1A3E] text-white p-4 md:p-8 flex flex-col">
      {/* Header */}
      <div className="max-w-6xl mx-auto w-full mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-cyan-400">
            GOT HACKED? EMERGENCY RESPONSE GUIDE
          </h1>
          <p className="text-gray-300">Act now. Follow these steps in order. You can recover.</p>
        </div>

        {/* Alert Banner */}
        <div className="bg-red-500/30 border-2 border-red-500 rounded-lg p-4 md:p-6 mb-8 flex items-center gap-4">
          <AlertTriangle className="w-8 h-8 md:w-10 md:h-10 text-red-400 flex-shrink-0 animate-pulse" />
          <div>
            <p className="font-bold text-red-300 text-lg">⚠️ YOU THINK YOU'RE HACKED?</p>
            <p className="text-red-200 text-sm md:text-base">
              Follow these steps NOW. Don't panic. Most cases can be recovered.
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-cyan-400">
              Progress: {completedCount} of {totalCount} actions completed
            </span>
            <span className="text-xs text-gray-400">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden border border-cyan-500/30">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-green-500 transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        {/* Steps */}
        <div className="lg:col-span-3 space-y-4">
          {steps.map((step, index) => {
            const isExpanded = expandedSteps.has(step.id);
            const allActionsCompleted = step.actions.every((a) => a.completed);
            const StepIcon = allActionsCompleted ? CheckCircle2 : AlertTriangle;

            return (
              <div
                key={step.id}
                className={`border-2 rounded-lg overflow-hidden transition-all ${
                  allActionsCompleted
                    ? 'bg-green-500/10 border-green-500/40'
                    : step.urgency === 'URGENT'
                      ? 'bg-red-500/20 border-red-500/40'
                      : step.urgency === 'Important'
                        ? 'bg-yellow-500/20 border-yellow-500/40'
                        : 'bg-blue-500/20 border-blue-500/40'
                }`}
              >
                <button
                  onClick={() => toggleStep(step.id)}
                  className="w-full p-4 md:p-6 flex items-center justify-between hover:bg-white/5 transition-colors text-left"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <StepIcon
                      className={`w-6 h-6 flex-shrink-0 ${
                        allActionsCompleted ? 'text-green-400' : 'text-red-400'
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-bold text-lg">{`STEP ${step.id}: ${step.title}`}</h3>
                        <span
                          className={`text-xs px-2 py-1 rounded-full bg-black/30 ${
                            step.urgency === 'URGENT'
                              ? 'text-red-400'
                              : step.urgency === 'Important'
                                ? 'text-yellow-400'
                                : 'text-blue-400'
                          }`}
                        >
                          {step.urgency}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mt-1">{step.timeframe}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-6 h-6 flex-shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-white/10 bg-black/20 px-4 md:px-6 py-4">
                    <div className="space-y-3 mb-4">
                      {step.actions.map((action) => (
                        <label key={action.id} className="flex items-start gap-3 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={action.completed}
                            onChange={() => toggleAction(step.id, action.id)}
                            className="w-5 h-5 mt-0.5 rounded border-2 border-cyan-500 bg-transparent cursor-pointer accent-cyan-500 flex-shrink-0"
                          />
                          <span
                            className={`text-sm transition-all ${
                              action.completed
                                ? 'text-gray-400 line-through'
                                : 'text-gray-200 group-hover:text-white'
                            }`}
                          >
                            {action.text}
                          </span>
                        </label>
                      ))}
                    </div>

                    {step.tips && (
                      <div className="bg-cyan-500/10 border border-cyan-500/30 rounded p-3 mb-4">
                        <p className="text-xs md:text-sm text-cyan-300">
                          💡 <strong>Tip:</strong> {step.tips}
                        </p>
                      </div>
                    )}

                    {step.link && (
                      <a
                        href={step.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-500/50 rounded hover:bg-cyan-500/30 transition-colors text-cyan-400 text-sm font-semibold"
                      >
                        {step.link.text}
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {completedCount === totalCount && (
            <div className="bg-green-500/20 border-2 border-green-500 rounded-lg p-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-green-300 mb-2">YOU'VE COMPLETED ALL STEPS!</h3>
              <p className="text-green-200 text-sm">
                Monitor your accounts for 30 days. You've taken the right action.
              </p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-4">
          {/* 20+ Scams Button */}
          <button
            onClick={() => setCurrentView('scams')}
            className="w-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 border-2 border-purple-500 rounded-lg p-4 hover:from-purple-500/40 hover:to-pink-500/40 transition-all text-left group"
          >
            <h3 className="font-bold text-purple-400 mb-2">🎯 20+ Scam Types</h3>
            <p className="text-xs text-gray-300 mb-2">Find your scam and get detailed reporting guide</p>
            <span className="text-xs text-purple-400 group-hover:text-purple-300">View All Scams →</span>
          </button>

          {/* Bank Numbers */}
          <div className="bg-blue-500/10 border-2 border-blue-500/40 rounded-lg p-4">
            <h3 className="font-bold text-blue-300 mb-3 flex items-center gap-2">
              <Phone className="w-5 h-5" />
              Bank Helplines
            </h3>
            <div className="space-y-2">
              {bankNumbers.map((bank, idx) => (
                <div key={idx} className="text-xs">
                  <p className="text-gray-400">{bank.name}</p>
                  <p className="text-cyan-400 font-mono font-bold text-sm">{bank.number}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cybercrime Link */}
          <a
            href="https://www.cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border-2 border-cyan-500 rounded-lg p-4 hover:from-cyan-500/40 hover:to-blue-500/40 transition-all"
          >
            <div>
              <h3 className="font-bold text-cyan-400">Cybercrime Portal</h3>
              <p className="text-xs text-gray-400">Go to cybercrime.gov.in</p>
            </div>
            <ExternalLink className="w-4 h-4 text-cyan-400" />
          </a>

          {/* Important Notes */}
          <div className="bg-cyan-500/10 border-2 border-cyan-500/40 rounded-lg p-4">
            <h3 className="font-bold text-cyan-300 mb-3">⭐ Important:</h3>
            <ul className="space-y-1 text-xs text-gray-300">
              <li>✓ Save complaint reference number</li>
              <li>✓ Don't reuse old passwords</li>
              <li>✓ Use 2FA everywhere</li>
              <li>✓ Keep FIR number safe</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GotHackedGuide;
