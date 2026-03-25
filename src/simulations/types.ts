export type StepKind = 'message' | 'call' | 'website' | 'payment' | 'choice' | 'result';

export type ChoiceAction = 'approve' | 'reject' | 'share_otp' | 'ignore' | 'pay' | 'report' | 'open_link';

export interface SimulationChoice {
  id: string;
  label: string;
  action: ChoiceAction;
  isSafe: boolean;
  consequence: string;
  xpDelta: number;
  nextStepId?: string;
}

export interface SimulationStep {
  id: string;
  kind: StepKind;
  title: string;
  content: string;
  websiteTemplate?: 'generic' | 'instagram-login';
  channel?: 'sms' | 'whatsapp' | 'email';
  from?: string;
  subtext?: string;
  domain?: string;
  amount?: number;
  timerSeconds?: number;
  choices?: SimulationChoice[];
  autoChoiceId?: string;
}

export interface SimulationDefinition {
  id: string;
  name: string;
  attackType: string;
  description: string;
  rewardXp: number;
  steps: SimulationStep[];
}

export interface DecisionLog {
  stepId: string;
  choiceId: string;
  isSafe: boolean;
  consequence: string;
}