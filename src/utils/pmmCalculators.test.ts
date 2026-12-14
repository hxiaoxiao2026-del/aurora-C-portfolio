import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  calculateHardwareMargin,
  calculateLaunchRisk,
  calculatePetBundle,
  computeConversionDelta,
  detectAgentTaskRisks,
  formatMetricValue,
  simulateAgentTrust,
  t,
  validateContactForm,
} from './pmmCalculators';

test('t returns Chinese or English string accurately', () => {
  const sample = { zh: '精选案例', en: 'Case Studies' };
  assert.equal(t(sample, 'zh'), '精选案例');
  assert.equal(t(sample, 'en'), 'Case Studies');
});

test('calculateHardwareMargin computes aggressive penetration band and cost shares correctly', () => {
  const result = calculateHardwareMargin({
    bomCost: 56,
    crowdfundingPrice: 129,
    platformCommissionRate: 0.2,
    competitorPrice: 149,
  });

  assert.equal(result.platformFee, 25.8);
  assert.equal(result.netRevenue, 103.2);
  assert.equal(result.unitMargin, 47.2);
  assert.equal(result.grossMarginPct, 36.6);
  assert.equal(result.deltaVsCompetitor, -20);
  assert.equal(result.deltaPctVsCompetitor, -13);
  assert.equal(result.bomSharePct, 43.4);
  assert.equal(result.feeSharePct, 20);
  assert.equal(result.marginSharePct, 36.6);
  assert.equal(result.verdictKey, 'aggressive');
});

test('calculateHardwareMargin flags negative unit margin accurately', () => {
  const result = calculateHardwareMargin({
    bomCost: 95,
    crowdfundingPrice: 99,
    platformCommissionRate: 0.2,
    competitorPrice: 149,
  });

  assert.equal(result.unitMargin < 0, true);
  assert.equal(result.marginSharePct, 0);
  assert.equal(result.verdictKey, 'negative');
});

test('calculateHardwareMargin flags premium tier above competitor benchmark', () => {
  const result = calculateHardwareMargin({
    bomCost: 60,
    crowdfundingPrice: 179,
    platformCommissionRate: 0.2,
    competitorPrice: 149,
  });

  assert.equal(result.deltaVsCompetitor, 30);
  assert.equal(result.deltaPctVsCompetitor, 20);
  assert.equal(result.verdictKey, 'premium');
});

test('calculatePetBundle computes tiered bundle discounts and AOV multiples cleanly', () => {
  const single = calculatePetBundle([
    { id: 'feeder', price: 399, selected: true },
    { id: 'fountain', price: 129, selected: false },
    { id: 'camera', price: 149, selected: false },
  ]);
  assert.equal(single.selectedCount, 1);
  assert.equal(single.discountRate, 0);
  assert.equal(single.bundlePrice, 399);
  assert.equal(single.savings, 0);
  assert.equal(single.aovMultiple, 1);
  assert.equal(single.tierKey, 'single');

  const duo = calculatePetBundle([
    { id: 'feeder', price: 399, selected: true },
    { id: 'fountain', price: 129, selected: true },
    { id: 'camera', price: 149, selected: false },
  ]);
  assert.equal(duo.selectedCount, 2);
  assert.equal(duo.originalTotal, 528);
  assert.equal(duo.discountRate, 0.1);
  assert.equal(duo.bundlePrice, 475);
  assert.equal(duo.savings, 53);
  assert.equal(duo.aovMultiple, 1.19);
  assert.equal(duo.tierKey, 'duo');

  const stack = calculatePetBundle([
    { id: 'feeder', price: 399, selected: true },
    { id: 'fountain', price: 129, selected: true },
    { id: 'camera', price: 149, selected: true },
  ]);
  assert.equal(stack.selectedCount, 3);
  assert.equal(stack.originalTotal, 677);
  assert.equal(stack.discountRate, 0.15);
  assert.equal(stack.bundlePrice, 575);
  assert.equal(stack.savings, 102);
  assert.equal(stack.aovMultiple, 1.44);
  assert.equal(stack.tierKey, 'stack');
});

test('calculateLaunchRisk flags high risk when 4 SKUs collide with blocked vendor', () => {
  const blocked = calculateLaunchRisk({
    concurrentProjects: 4,
    vendorStatus: 'blocked',
    designSupport: 'solo',
  });
  assert.equal(blocked.riskLevel, 'high');
  assert.equal(blocked.scheduleSlipWeeks, 3);
  assert.equal(blocked.mitigationKey, 'replace_vendor');

  const recoveredSolo = calculateLaunchRisk({
    concurrentProjects: 4,
    vendorStatus: 'recovered',
    designSupport: 'solo',
  });
  assert.equal(recoveredSolo.riskLevel, 'moderate');
  assert.equal(recoveredSolo.pressureScore, 66);
  assert.equal(recoveredSolo.scheduleSlipWeeks, 1);

  const recovered = calculateLaunchRisk({
    concurrentProjects: 2,
    vendorStatus: 'recovered',
    designSupport: 'team',
  });
  assert.equal(recovered.riskLevel, 'low');
  assert.equal(recovered.scheduleSlipWeeks, 0);
  assert.equal(recovered.mitigationKey, 'on_track');
});

test('validateContactForm rejects empty or invalid inputs without silent fallback', () => {
  const empty = validateContactForm({
    name: '   ',
    company: '',
    email: 'invalid-email',
    message: 'hi',
  });

  assert.equal(empty.valid, false);
  assert.equal(empty.errors.name, 'required');
  assert.equal(empty.errors.email, 'invalid_email');
  assert.equal(empty.errors.message, 'too_short');

  const ok = validateContactForm({
    name: '陈经理',
    company: 'AI 产品团队',
    email: 'hr@example.com',
    message: '欢迎沟通 Personal Agent 产品营销岗位面试时间。',
  });

  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  const mailtoZh = buildMailtoHref(
    {
      name: '陈经理',
      company: 'AI 产品团队',
      email: 'hr@example.com',
      message: '欢迎沟通 Personal Agent 产品营销岗位面试时间。',
    },
    'zh',
  );
  assert.equal(mailtoZh.startsWith('mailto:2464686132@qq.com?subject='), true);
  assert.equal(mailtoZh.includes(encodeURIComponent('AI 产品团队')), true);
});

test('computeConversionDelta verifies exact A810 Pro vs M800 first-month lift and bounce drop', () => {
  const tmallCvr = computeConversionDelta(2.76, 1.28, 'cvr');
  assert.equal(tmallCvr.formattedDelta, '+115.63%');
  assert.equal(tmallCvr.outcomeTone, 'positive');

  const tmallBounce = computeConversionDelta(49.16, 60.1, 'bounce');
  assert.equal(tmallBounce.formattedDelta, '-18.20%');
  assert.equal(tmallBounce.outcomeTone, 'positive');

  const tmallDwell = computeConversionDelta(19.52, 27.1, 'dwell_positive');
  assert.equal(tmallDwell.formattedDelta, '-27.97%');
  assert.equal(tmallDwell.outcomeTone, 'positive');

  const jdCvr = computeConversionDelta(5.03, 1.36, 'cvr');
  assert.equal(jdCvr.formattedDelta, '+269.85%');
  assert.equal(jdCvr.outcomeTone, 'positive');

  const jdDwell = computeConversionDelta(72.63, 83.07, 'dwell_positive');
  assert.equal(jdDwell.formattedDelta, '-12.57%');
  assert.equal(jdDwell.outcomeTone, 'positive');
});

test('computeConversionDelta verifies A400 Pro vs A510 channel split including honest Tmall negative signal', () => {
  const jdCvr = computeConversionDelta(6.49, 3.14, 'cvr');
  assert.equal(jdCvr.formattedDelta, '+106.69%');
  assert.equal(jdCvr.outcomeTone, 'positive');

  const jdDwell = computeConversionDelta(58.46, 72.38, 'dwell_positive');
  assert.equal(jdDwell.formattedDelta, '-19.23%');
  assert.equal(jdDwell.outcomeTone, 'positive');

  const tmallCvr = computeConversionDelta(1.1, 1.6, 'cvr');
  assert.equal(tmallCvr.formattedDelta, '-31.25%');
  assert.equal(tmallCvr.outcomeTone, 'warning');

  const tmallBounce = computeConversionDelta(76.2, 67.42, 'bounce');
  assert.equal(tmallBounce.formattedDelta, '+13.02%');
  assert.equal(tmallBounce.outcomeTone, 'warning');

  const tmallDwell = computeConversionDelta(13.18, 21.1, 'dwell_negative');
  assert.equal(tmallDwell.formattedDelta, '-37.54%');
  assert.equal(tmallDwell.outcomeTone, 'warning');

  assert.equal(formatMetricValue(5.03, '%'), '5.03%');
  assert.equal(formatMetricValue(27.1, 's'), '27.10s');
});

test('detectAgentTaskRisks classifies financial, external comms, and cross-app risks from custom tasks', () => {
  const risks = detectAgentTaskRisks('帮我跨平台比价订机票并自动付款，再微信发给老板');
  assert.equal(risks.includes('financial'), true);
  assert.equal(risks.includes('external_comms'), true);
  assert.equal(risks.includes('cross_app'), true);

  const fallback = detectAgentTaskRisks('总结一篇文章');
  assert.deepEqual(fallback, ['cross_app']);
});

test('simulateAgentTrust demonstrates overpromise trust collapse vs restrained sweet spot', () => {
  const overpromised = simulateAgentTrust({
    taskText: '帮我自动回复重要客户邮件并直接订机票付款',
    promiseStance: 'overpromise',
    modelReliability: 68,
    hasApprovalGate: false,
    hasSourceCitations: false,
  });

  const restrained = simulateAgentTrust({
    taskText: '帮我自动回复重要客户邮件并直接订机票付款',
    promiseStance: 'restrained',
    modelReliability: 68,
    hasApprovalGate: true,
    hasSourceCitations: true,
  });

  // Overpromising may look flashier on raw click appeal or close,
  // but restrained + guardrails drastically outperforms on satisfaction & Day-7 retention
  assert.equal(overpromised.verdictKey, 'trust_collapse');
  assert.equal(overpromised.expectationGap < -18, true);
  assert.equal(restrained.verdictKey, 'sweet_spot');
  assert.equal(restrained.firstRunSatisfaction > overpromised.firstRunSatisfaction + 30, true);
  assert.equal(restrained.day7Retention > overpromised.day7Retention + 30, true);
});


