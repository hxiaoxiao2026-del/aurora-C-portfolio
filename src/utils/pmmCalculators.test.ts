import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  calculateHardwareMargin,
  calculateLaunchRisk,
  calculatePetBundle,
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
    company: '阶跃星辰',
    email: 'hr@stepfun.com',
    message: '欢迎沟通 Personal Agent PMM 岗位面试时间。',
  });

  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});

  const mailtoZh = buildMailtoHref(
    {
      name: '陈经理',
      company: '阶跃星辰',
      email: 'hr@stepfun.com',
      message: '欢迎沟通 Personal Agent PMM 岗位面试时间。',
    },
    'zh',
  );
  assert.equal(mailtoZh.startsWith('mailto:2464686132@qq.com?subject='), true);
  assert.equal(mailtoZh.includes(encodeURIComponent('阶跃星辰')), true);
});
