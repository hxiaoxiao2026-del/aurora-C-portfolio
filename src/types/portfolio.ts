export type Lang = 'zh' | 'en';

export interface BiText {
  zh: string;
  en: string;
}

export interface MetricProof {
  value: BiText;
  label: BiText;
  context: BiText;
}

export interface ExternalLink {
  label: BiText;
  href: string;
}

export interface CapabilityPillar {
  index: string;
  title: BiText;
  subtitle: BiText;
  summary: BiText;
  evidence: BiText;
}

export interface OperatingPhase {
  id: string;
  num: string;
  title: BiText;
  subtitle: BiText;
  principle: BiText;
  hardwareProof: BiText;
  agentPlaybook: BiText;
  deliverables: BiText[];
  jdAlignment?: BiText;
}

export interface ArchiveDirectoryGroup {
  id: string;
  num: string;
  title: BiText;
  countLabel: BiText;
  summary: BiText;
  links: ExternalLink[];
}

export interface CaseMetric {
  value: BiText;
  label: BiText;
}

export interface DiagnosisItem {
  dimension: BiText;
  demoClaim: BiText;
  promiseBoundary: BiText;
  action: BiText;
}

export interface CaseStudy {
  id: string;
  index: string;
  category: BiText;
  timeframe: BiText;
  company: BiText;
  title: BiText;
  oneLiner: BiText;
  image: string;
  imageAlt: BiText;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageDarkBg?: boolean;
  originalLinks: ExternalLink[];
  metrics: CaseMetric[];
  hrBullets: BiText[];
  deepDive: {
    background: BiText;
    roleAndScope: BiText;
    challenge: BiText;
    positioningStrategy: BiText;
    executionSteps: {
      stage: BiText;
      detail: BiText;
    }[];
    diagnosis?: DiagnosisItem[];
    outcomes: BiText[];
    reflection: BiText;
    measurementFocus: BiText[];
  };
}

export interface SecondaryWorkItem {
  id: string;
  year: string;
  title: BiText;
  role: BiText;
  outcome: BiText;
  image?: string;
  imageAlt?: BiText;
  imageFit?: 'cover' | 'contain' | 'poster';
  imagePosition?: string;
  imageBgClass?: string;
  originalLinks: ExternalLink[];
}

export interface AgentScenario {
  id: string;
  label: BiText;
  userNeed: BiText;
  canDemo: BiText;
  canPromise: BiText;
  failureModes: BiText[];
  overpromisedCopy: BiText;
  restrainedCopy: BiText;
  firstTaskChecklist: BiText[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: BiText;
  role: BiText;
  location: BiText;
  keyMetrics?: BiText;
  roleFocus?: BiText;
  summary: BiText;
  highlights: BiText[];
  agentFit?: BiText;
}

export interface PricingInput {
  bomCost: number;
  crowdfundingPrice: number;
  platformCommissionRate: number; // e.g. 0.15, 0.20, 0.25
  competitorPrice?: number;
}

export interface PricingResult {
  platformFee: number;
  netRevenue: number;
  unitMargin: number;
  grossMarginPct: number;
  deltaVsCompetitor: number;
  deltaPctVsCompetitor: number;
  bomSharePct: number;
  feeSharePct: number;
  marginSharePct: number;
  verdictKey: 'aggressive' | 'balanced' | 'premium' | 'negative';
}

export interface PetBundleItem {
  id: string;
  price: number;
  selected: boolean;
}

export interface PetBundleResult {
  selectedCount: number;
  originalTotal: number;
  discountRate: number; // e.g. 0, 0.1, 0.15
  bundlePrice: number;
  savings: number;
  aovMultiple: number;
  tierKey: 'single' | 'duo' | 'stack';
}

export interface ConcurrencyInput {
  concurrentProjects: number; // 1..4
  vendorStatus: 'blocked' | 'recovered';
  designSupport: 'solo' | 'team';
}

export interface ConcurrencyResult {
  pressureScore: number; // 0..100
  riskLevel: 'low' | 'moderate' | 'high';
  scheduleSlipWeeks: number;
  mitigationKey: 'replace_vendor' | 'rebalance_scope' | 'on_track';
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormData, 'required' | 'invalid_email' | 'too_short'>>;
}
