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
