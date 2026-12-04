import type {
  BiText,
  ConcurrencyInput,
  ConcurrencyResult,
  ContactFormData,
  ContactValidationResult,
  Lang,
  PetBundleItem,
  PetBundleResult,
  PricingInput,
  PricingResult,
} from '../types/portfolio';

export function t(text: BiText, lang: Lang): string {
  return lang === 'zh' ? text.zh : text.en;
}

export function assetUrl(path: string): string {
  const base = (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

/**
 * 4-dimension pricing & margin simulator grounded in the Mijia Smart Pet Fountain 2
 * GTM model (BOM cost vs. crowdfunding price vs. platform commission vs. ¥149 competitor).
 */
export function calculateHardwareMargin(input: PricingInput): PricingResult {
  const competitorPrice = input.competitorPrice ?? 149;
  const bomCost = Math.max(1, Number.isFinite(input.bomCost) ? input.bomCost : 55);
  const crowdfundingPrice = Math.max(
    1,
    Number.isFinite(input.crowdfundingPrice) ? input.crowdfundingPrice : 129,
  );
  const commissionRate = Math.min(
    0.5,
    Math.max(0, Number.isFinite(input.platformCommissionRate) ? input.platformCommissionRate : 0.2),
  );

  const platformFee = Number((crowdfundingPrice * commissionRate).toFixed(2));
  const netRevenue = Number((crowdfundingPrice - platformFee).toFixed(2));
  const unitMargin = Number((netRevenue - bomCost).toFixed(2));
  const grossMarginPct = Number(((unitMargin / crowdfundingPrice) * 100).toFixed(1));
  const deltaVsCompetitor = Number((crowdfundingPrice - competitorPrice).toFixed(0));
  const deltaPctVsCompetitor = Number(
    (((crowdfundingPrice - competitorPrice) / competitorPrice) * 100).toFixed(0),
  );

  const bomSharePct = Number(Math.min(100, (bomCost / crowdfundingPrice) * 100).toFixed(1));
  const feeSharePct = Number(Math.min(100, (platformFee / crowdfundingPrice) * 100).toFixed(1));
  const marginSharePct = Number(Math.max(0, 100 - bomSharePct - feeSharePct).toFixed(1));

  let verdictKey: PricingResult['verdictKey'] = 'balanced';
  if (unitMargin <= 0) {
    verdictKey = 'negative';
  } else if (deltaVsCompetitor <= -15 && grossMarginPct >= 20) {
    verdictKey = 'aggressive';
  } else if (deltaVsCompetitor > 10) {
    verdictKey = 'premium';
  }

  return {
    platformFee,
    netRevenue,
    unitMargin,
    grossMarginPct,
    deltaVsCompetitor,
    deltaPctVsCompetitor,
    bomSharePct,
    feeSharePct,
    marginSharePct,
    verdictKey,
  };
}

/**
 * Multi-SKU smart-pet ecosystem bundle valuation model grounded in Mijia Smart Pet
 * Feeder 2 Visual + Fountain 2 cross-sell packaging strategy (anonymized simulation).
 */
export function calculatePetBundle(
  items: PetBundleItem[],
  anchorPrice = 399,
): PetBundleResult {
  const active = items.filter((item) => item.selected && Number.isFinite(item.price) && item.price > 0);
  const selectedCount = active.length;
  const originalTotal = active.reduce((sum, item) => sum + item.price, 0);

  let discountRate = 0;
  let tierKey: PetBundleResult['tierKey'] = 'single';
  if (selectedCount >= 3) {
    discountRate = 0.15;
    tierKey = 'stack';
  } else if (selectedCount === 2) {
    discountRate = 0.1;
    tierKey = 'duo';
  }

  const bundlePrice = Math.round(originalTotal * (1 - discountRate));
  const savings = Math.max(0, originalTotal - bundlePrice);
  const safeAnchor = anchorPrice > 0 ? anchorPrice : 399;
  const aovMultiple =
    selectedCount === 0 ? 0 : Number((bundlePrice / safeAnchor).toFixed(2));

  return {
    selectedCount,
    originalTotal,
    discountRate,
    bundlePrice,
    savings,
    aovMultiple,
    tierKey,
  };
}

/**
 * Multi-SKU concurrent launch pressure simulator grounded in the Xiaomi Outdoor Camera
 * BW500 domestic + global launch recovery workflow.
 */
export function calculateLaunchRisk(input: ConcurrencyInput): ConcurrencyResult {
  const projects = Math.min(4, Math.max(1, Math.round(input.concurrentProjects)));
  const baseLoad = projects * 13; // 13..52
  const vendorPenalty = input.vendorStatus === 'blocked' ? 30 : 0;
  const soloPenalty = input.designSupport === 'solo' ? 14 : 0;

  const pressureScore = Math.min(100, Math.max(10, baseLoad + vendorPenalty + soloPenalty));

  let riskLevel: ConcurrencyResult['riskLevel'] = 'low';
  if (pressureScore >= 75) {
    riskLevel = 'high';
  } else if (pressureScore >= 46) {
    riskLevel = 'moderate';
  }

  let scheduleSlipWeeks = 0;
  if (input.vendorStatus === 'blocked') {
    scheduleSlipWeeks = projects >= 3 ? 3 : 2;
  } else if (projects === 4 && input.designSupport === 'solo') {
    scheduleSlipWeeks = 1;
  }

  let mitigationKey: ConcurrencyResult['mitigationKey'] = 'on_track';
  if (input.vendorStatus === 'blocked') {
    mitigationKey = 'replace_vendor';
  } else if (pressureScore >= 55) {
    mitigationKey = 'rebalance_scope';
  }

  return {
    pressureScore,
    riskLevel,
    scheduleSlipWeeks,
    mitigationKey,
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(form: ContactFormData): ContactValidationResult {
  const errors: ContactValidationResult['errors'] = {};

  if (!form.name.trim()) {
    errors.name = 'required';
  }
  if (!form.email.trim()) {
    errors.email = 'required';
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = 'invalid_email';
  }
  if (!form.message.trim()) {
    errors.message = 'required';
  } else if (form.message.trim().length < 8) {
    errors.message = 'too_short';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(form: ContactFormData, lang: Lang): string {
  const subject =
    lang === 'zh'
      ? `[面试沟通] ${form.company.trim() ? `${form.company.trim()} · ` : ''}${form.name.trim()}`
      : `[Product Marketing Interview] ${form.company.trim() ? `${form.company.trim()} · ` : ''}${form.name.trim()}`;

  const bodyLines = [
    lang === 'zh' ? `联系人：${form.name.trim()}` : `From: ${form.name.trim()}`,
    form.company.trim()
      ? lang === 'zh'
        ? `公司/团队：${form.company.trim()}`
        : `Company / Team: ${form.company.trim()}`
      : '',
    lang === 'zh' ? `回复邮箱：${form.email.trim()}` : `Reply Email: ${form.email.trim()}`,
    '',
    form.message.trim(),
  ].filter(Boolean);

  return `mailto:2464686132@qq.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    bodyLines.join('\n'),
  )}`;
}

export interface ConversionDeltaResult {
  relativeChangePct: number;
  formattedDelta: string;
  outcomeTone: 'positive' | 'warning';
}

/**
 * Computes exact relative change (%) between revised and baseline first-month
 * PDP conversion, bounce, or dwell-time metrics and classifies outcome polarity.
 */
export function computeConversionDelta(
  revisedValue: number,
  baselineValue: number,
  metricKind: 'cvr' | 'bounce' | 'dwell_positive' | 'dwell_negative',
): ConversionDeltaResult {
  if (!Number.isFinite(baselineValue) || baselineValue <= 0 || !Number.isFinite(revisedValue)) {
    return {
      relativeChangePct: 0,
      formattedDelta: '0.00%',
      outcomeTone: 'warning',
    };
  }

  const scaledRevised = Math.round(revisedValue * 1000);
  const scaledBaseline = Math.round(baselineValue * 1000);
  const rawPct = ((scaledRevised - scaledBaseline) / scaledBaseline) * 100;
  const relativeChangePct =
    (Math.sign(rawPct) * Math.round(Math.abs(rawPct) * 100)) / 100;
  const sign = relativeChangePct > 0 ? '+' : '';
  const formattedDelta = `${sign}${relativeChangePct.toFixed(2)}%`;

  let outcomeTone: 'positive' | 'warning' = 'positive';
  if (metricKind === 'cvr') {
    outcomeTone = relativeChangePct >= 0 ? 'positive' : 'warning';
  } else if (metricKind === 'bounce') {
    outcomeTone = relativeChangePct <= 0 ? 'positive' : 'warning';
  } else if (metricKind === 'dwell_positive') {
    outcomeTone = 'positive';
  } else {
    outcomeTone = 'warning';
  }

  return {
    relativeChangePct,
    formattedDelta,
    outcomeTone,
  };
}

export function formatMetricValue(value: number, unit: '%' | 's'): string {
  return unit === '%' ? `${value.toFixed(2)}%` : `${value.toFixed(2)}s`;
}

const RISK_PATTERNS: { tag: 'financial' | 'external_comms' | 'cross_app' | 'privacy'; regex: RegExp }[] = [
  {
    tag: 'financial',
    regex: /付|支付|下单|订票|机票|酒店|买|报销|发票|转账|退款|退订|预算|pay|book|checkout|invoice|refund|expense|order/i,
  },
  {
    tag: 'external_comms',
    regex: /发|发送|回复|群聊|老板|客户|邮件|微信|邀约|通知|候选人|send|reply|email|wechat|slack|client|manager|invite/i,
  },
  {
    tag: 'cross_app',
    regex: /跨|多平台|比价|整理|汇总|抓取|打开|填表|同步|日程|表格|cross|app|compare|sync|scrape|calendar|sheet|multi/i,
  },
  {
    tag: 'privacy',
    regex: /聊天|记录|收件箱|私信|通讯录|授权|密码|账号|个人|病历|chat|inbox|private|contacts|permission|account|personal/i,
  },
];

export function detectAgentTaskRisks(
  taskText: string,
): ('financial' | 'external_comms' | 'cross_app' | 'privacy')[] {
  const trimmed = taskText.trim();
  if (!trimmed) return ['cross_app'];
  const matched = RISK_PATTERNS.filter((p) => p.regex.test(trimmed)).map((p) => p.tag);
  return matched.length > 0 ? matched : ['cross_app'];
}

/**
 * Deterministic Personal Agent Product Marketing simulator.
 * Models the real tension between landing-page click appeal vs. first-run
 * expectation satisfaction and Day-7 delegation retention under different
 * messaging stances, model reliability levels, and UX guardrails.
 */
export function simulateAgentTrust(input: {
  taskText: string;
  promiseStance: 'overpromise' | 'vague' | 'restrained';
  modelReliability: number;
  hasApprovalGate: boolean;
  hasSourceCitations: boolean;
  manualRisks?: ('financial' | 'external_comms' | 'cross_app' | 'privacy')[];
}) {
  const clamp = (val: number, min: number, max: number) =>
    Math.min(max, Math.max(min, Math.round(val)));

  const reliability = clamp(
    Number.isFinite(input.modelReliability) ? input.modelReliability : 70,
    40,
    95,
  );
  const detectedRisks =
    input.manualRisks && input.manualRisks.length > 0
      ? input.manualRisks
      : detectAgentTaskRisks(input.taskText);

  const hasHighLiability =
    detectedRisks.includes('financial') || detectedRisks.includes('external_comms');
  const riskPenalty =
    detectedRisks.length * 4 + (hasHighLiability ? 10 : 0);

  // Perceived user expectation implied by marketing claim
  const impliedExpectation =
    input.promiseStance === 'overpromise'
      ? 96
      : input.promiseStance === 'vague'
        ? 82
        : 74;

  // Initial click appeal on landing page / ad creative
  const baseAppeal =
    input.promiseStance === 'overpromise'
      ? 87
      : input.promiseStance === 'vague'
        ? 63
        : 79;
  const appealBonus =
    (input.hasSourceCitations ? 4 : 0) +
    (input.promiseStance === 'restrained' && input.hasApprovalGate ? 4 : 0);
  const clickAppeal = clamp(baseAppeal + appealBonus, 45, 95);

  // Effective user-perceived reliability with UX guardrails
  const gateBonus = input.hasApprovalGate ? (hasHighLiability ? 16 : 10) : 0;
  const citationBonus = input.hasSourceCitations ? 8 : 0;
  const effectiveReliability = clamp(
    reliability + gateBonus + citationBonus - (input.hasApprovalGate ? riskPenalty * 0.3 : riskPenalty),
    22,
    96,
  );

  // Expectation gap: effective delivery minus promised expectation
  const expectationGap = Math.round(effectiveReliability - impliedExpectation);

  // First-run satisfaction penalizes negative expectation gaps sharply (1.35x disappointment weight)
  const rawSatisfaction =
    expectationGap < 0
      ? 78 + expectationGap * 1.35
      : 80 + Math.min(14, expectationGap * 0.65);
  const firstRunSatisfaction = clamp(rawSatisfaction, 18, 95);

  // Day-7 delegation retention depends heavily on first-run satisfaction & trust safety
  const stanceRetentionModifier =
    input.promiseStance === 'restrained'
      ? 8
      : input.promiseStance === 'vague'
        ? -4
        : -11;
  const day7Retention = clamp(
    firstRunSatisfaction * 0.72 +
      stanceRetentionModifier +
      (input.hasApprovalGate ? 5 : -6) +
      (input.hasSourceCitations ? 3 : 0),
    12,
    84,
  );

  let verdictKey: 'trust_collapse' | 'friction_watch' | 'sweet_spot' = 'friction_watch';
  if (firstRunSatisfaction < 55 || expectationGap <= -18) {
    verdictKey = 'trust_collapse';
  } else if (firstRunSatisfaction >= 78 && day7Retention >= 60) {
    verdictKey = 'sweet_spot';
  }

  return {
    detectedRisks,
    riskPenalty,
    clickAppeal,
    firstRunSatisfaction,
    day7Retention,
    expectationGap,
    verdictKey,
  };
}


