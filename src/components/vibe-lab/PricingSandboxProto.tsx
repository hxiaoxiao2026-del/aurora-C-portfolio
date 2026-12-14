import { useState } from 'react';
import type { Lang } from '../../types/portfolio';
import { calculateHardwareMargin, t } from '../../utils/pmmCalculators';
import { AgentTransferBar, ProtoBriefStrip } from './ProtoBriefStrip';

interface PricingSandboxProtoProps {
  lang: Lang;
}

const FOUNTAIN_ROADMAP = [
  {
    stage: 'STAGE 01',
    weeks: 'W1 – W2',
    title: { zh: '四维精算定价', en: '4-Factor Pricing Lock' },
    detail: {
      zh: '交叉测算 BOM、平台分成与 ¥149 竞品锚点，锁定众筹击穿价与利润底线。',
      en: 'Cross-modeled BOM, platform fees, and ¥149 rival anchor to lock launch price.',
    },
  },
  {
    stage: 'STAGE 02',
    weeks: 'W3 – W4',
    title: { zh: '跨生态三方拉通', en: '3-Party Support Handoff' },
    detail: {
      zh: '拉通小米云端产品经理、初代代工厂与内部客服，前置化解老品客诉断点。',
      en: 'Aligned Xiaomi PM, legacy OEM, and support desk to eliminate transition friction.',
    },
  },
  {
    stage: 'STAGE 03',
    weeks: 'W5 – W6',
    title: { zh: '水电分离视觉定案', en: '3D Water-Power Visuals' },
    detail: {
      zh: '完成内部水路 3D 透视与提拉断电演示脚本，同步验收彩盒与详情页资产。',
      en: 'Finalized 3D water-power separation visuals, PDP narrative, and packaging proofs.',
    },
  },
  {
    stage: 'STAGE 04',
    weeks: 'W7 – W8',
    title: { zh: '众筹与口碑合围', en: 'Crowdfunding Rollout' },
    detail: {
      zh: '小米有品一站式上架，围绕“易拆洗+健康过滤”痛点联动宠物社区种草。',
      en: 'Launched crowdfunding alongside pet-community content focused on easy-clean hygiene.',
    },
  },
];

export function PricingSandboxProto({ lang }: PricingSandboxProtoProps) {
  const [bomCost, setBomCost] = useState<number>(65);
  const [crowdfundingPrice, setCrowdfundingPrice] = useState<number>(129);
  const [commissionRate, setCommissionRate] = useState<number>(0.2);

  const pricing = calculateHardwareMargin({
    bomCost,
    crowdfundingPrice,
    platformCommissionRate: commissionRate,
    competitorPrice: 149,
  });

  const verdictCopy: Record<typeof pricing.verdictKey, { zh: string; en: string; tone: string }> = {
    aggressive: {
      zh: '击穿价优胜区（显著低于 ¥149 竞品且保持健康毛利）',
      en: 'Penetration Sweet Spot (Well below ¥149 rival with healthy margin)',
      tone: 'text-[#1449B8]',
    },
    balanced: {
      zh: '稳健平衡区间（兼顾价格竞争力与生态链净利）',
      en: 'Balanced Commercial Band (Competitive price & sustainable margin)',
      tone: 'text-[#12151C]',
    },
    premium: {
      zh: '溢价区间（高于 ¥149 锚点，需强差异化场景支撑转化）',
      en: 'Premium Tier (Above ¥149 benchmark—requires clear feature edge)',
      tone: 'text-[#D4830A]',
    },
    negative: {
      zh: '亏损红线预警（扣除平台扣点与 BOM 后单台净利为负）',
      en: 'Margin Alert (Negative unit margin after platform fee & BOM)',
      tone: 'text-rose-600',
    },
  };

  const clampBom = (next: number) => setBomCost(Math.min(95, Math.max(45, next)));
  const clampPrice = (next: number) => setCrowdfundingPrice(Math.min(199, Math.max(99, next)));

  return (
    <div
      role="tabpanel"
      id="panel-pricing"
      aria-labelledby="tab-pricing"
      className="space-y-6"
    >
      <div className="flex flex-col gap-2 border-b border-[#E6EDF6] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[#1449B8]">
            {lang === 'zh'
              ? '源自米家智能宠物饮水机 2 · 4 维定价与毛利框架'
              : 'GROUNDED IN MIJIA SMART PET FOUNTAIN 2 · 4-FACTOR PRICING MODEL'}
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
            {lang === 'zh'
              ? '红海众筹定价、平台扣点与成本结构沙盘'
              : 'Red-Ocean Pricing, Platform Commission & Cost Structure Sandbox'}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setBomCost(65);
            setCrowdfundingPrice(129);
            setCommissionRate(0.2);
          }}
          className="self-start rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-semibold text-[#525D70] whitespace-nowrap transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 sm:self-auto"
        >
          {lang === 'zh' ? '恢复 ¥129 黄金测算点' : 'Reset to ¥129 Benchmark'}
        </button>
      </div>

      <ProtoBriefStrip
        lang={lang}
        columns={[
          {
            label: { zh: '01 · 项目背景', en: '01 · Context' },
            title: { zh: '两年迭代与白牌低价围剿', en: '2-Year Refresh vs. Low-Price Rivals' },
            body: {
              zh: '初代上市满两年，新兴白牌以低价抢量；二代需以极简体验与强性价比重新夺回养宠用户心智。',
              en: 'Two years after Gen 1, white-label rivals flooded the market—Gen 2 needed sharp pricing without eroding Mijia quality.',
            },
          },
          {
            label: { zh: '02 · 核心难点', en: '02 · Challenge' },
            title: { zh: '利润红线与跨公司老品承接', en: 'Tight Margins & Legacy Handoff' },
            body: {
              zh: '需在 BOM、物流与平台分成间算清毛利底线，同时承接非我司研发的初代老品客诉，防止口碑反噬。',
              en: 'Had to protect net margin under platform fees while absorbing customer tickets from an externally built Gen 1.',
            },
          },
          {
            label: { zh: '03 · 破局解法', en: '03 · Resolution' },
            title: { zh: '四维测算模型 + 三方直连舱', en: '4-Factor Model + 3-Party Desk' },
            body: {
              zh: '建立 BOM / 售价 / 分成 / 竞品四维沙盘定格击穿价，并拉通小米云端与老品代工厂消除客诉断点。',
              en: 'Modeled all 4 margin levers for leadership sign-off and aligned Xiaomi, OEM, and support into one escalation flow.',
            },
          },
        ]}
      />

      {/* 3-Column Controls Deck */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6] lg:grid-cols-3">
        {/* Control 1: BOM Cost */}
        <div className="bg-[#F7FAFF] p-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="bom-slider" className="text-xs font-bold text-[#12151C]">
              {lang === 'zh' ? '1. 零部件制造成本 (BOM)' : '1. Unit BOM Cost'}
            </label>
            <span className="font-mono text-base font-bold text-[#12151C] tabular-nums">
              ¥{bomCost}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={lang === 'zh' ? '降低 BOM 成本 1 元' : 'Decrease BOM cost by 1'}
              onClick={() => clampBom(bomCost - 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              -
            </button>
            <input
              id="bom-slider"
              type="range"
              min={45}
              max={95}
              step={1}
              value={bomCost}
              onChange={(e) => setBomCost(Number(e.target.value))}
              className="gallery-range w-full"
            />
            <button
              type="button"
              aria-label={lang === 'zh' ? '增加 BOM 成本 1 元' : 'Increase BOM cost by 1'}
              onClick={() => clampBom(bomCost + 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              +
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '模拟无线低电压水泵、滤芯与包材工艺成本（¥45–¥95）'
              : 'Simulated wireless pump, filter & packaging cost (¥45–¥95)'}
          </p>
        </div>

        {/* Control 2: Target Launch Price */}
        <div className="bg-[#F7FAFF] p-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="price-slider" className="text-xs font-bold text-[#12151C]">
              {lang === 'zh' ? '2. 拟定众筹零售价' : '2. Target Launch Price'}
            </label>
            <span className="font-mono text-base font-bold text-[#1449B8] tabular-nums">
              ¥{crowdfundingPrice}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={lang === 'zh' ? '降低零售价 1 元' : 'Decrease launch price by 1'}
              onClick={() => clampPrice(crowdfundingPrice - 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              -
            </button>
            <input
              id="price-slider"
              type="range"
              min={99}
              max={199}
              step={1}
              value={crowdfundingPrice}
              onChange={(e) => setCrowdfundingPrice(Number(e.target.value))}
              className="gallery-range w-full"
            />
            <button
              type="button"
              aria-label={lang === 'zh' ? '提高零售价 1 元' : 'Increase launch price by 1'}
              onClick={() => clampPrice(crowdfundingPrice + 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              +
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '行业主流竞品常规定价锚点：¥149（拖动验证价格弹性）'
              : 'Category rival anchor: ¥149 (drag to test price elasticity)'}
          </p>
        </div>

        {/* Control 3: Platform Commission */}
        <div className="bg-[#F7FAFF] p-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#12151C]">
              {lang === 'zh' ? '3. 平台服务分成比例' : '3. Platform Commission'}
            </p>
            <span className="font-mono text-base font-bold text-[#12151C] tabular-nums">
              {Math.round(commissionRate * 100)}%
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1 rounded-full border border-[#DCE6F5] bg-white p-1">
            {[0.15, 0.2, 0.25].map((rate) => (
              <button
                key={rate}
                type="button"
                aria-pressed={commissionRate === rate}
                onClick={() => setCommissionRate(rate)}
                className={`min-h-8 rounded-full font-mono text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                  commissionRate === rate
                    ? 'bg-[#12151C] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                {Math.round(rate * 100)}%
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '模拟平台基础流转与生态渠道扣点比例'
              : 'Simulated platform fulfillment & channel commission tier'}
          </p>
        </div>
      </div>

      {/* Live Output Panel: Cost Waterfall Bar + 4 KPI Tiles */}
      <div className="rounded-[20px] border border-[#E6EDF6] bg-white p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#7D889B]">
              {lang === 'zh' ? '实时定价诊断结论' : 'Live Commercial Assessment'}
            </p>
            <p className={`mt-1 text-sm font-bold ${verdictCopy[pricing.verdictKey].tone}`}>
              {t(verdictCopy[pricing.verdictKey], lang)}
            </p>
          </div>
          <p className="text-[11px] text-[#7D889B]">
            {lang === 'zh' ? '脱敏模拟推演 · 非保密实际财报数据' : 'Anonymized simulation model'}
          </p>
        </div>

        {/* Visual Stacked Price Breakdown Bar */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#525D70]">
            <span className="flex items-center gap-1.5 font-mono tabular-nums">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#12151C]" />
              {lang === 'zh' ? `BOM 占比 ${pricing.bomSharePct}%` : `BOM ${pricing.bomSharePct}%`}
            </span>
            <span className="flex items-center gap-1.5 font-mono tabular-nums">
              <span className="h-2.5 w-2.5 rounded-xs bg-[#94A3B8]" />
              {lang === 'zh' ? `平台扣点 ${pricing.feeSharePct}%` : `Platform Fee ${pricing.feeSharePct}%`}
            </span>
            <span className="flex items-center gap-1.5 font-mono tabular-nums">
              <span
                className={`h-2.5 w-2.5 rounded-xs ${
                  pricing.unitMargin <= 0 ? 'bg-rose-600' : 'bg-[#1449B8]'
                }`}
              />
              {lang === 'zh' ? `生态链毛利 ${pricing.marginSharePct}%` : `Net Margin ${pricing.marginSharePct}%`}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-[#EDF3FC]"
          >
            <div
              className="h-full bg-[#12151C] transition-all duration-220"
              style={{ width: `${pricing.bomSharePct}%` }}
            />
            <div
              className="h-full bg-[#94A3B8] transition-all duration-220"
              style={{ width: `${pricing.feeSharePct}%` }}
            />
            <div
              className="h-full bg-[#1449B8] transition-all duration-220"
              style={{ width: `${pricing.marginSharePct}%` }}
            />
          </div>
        </div>

        {/* 4 Metric Tiles */}
        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-[#E6EDF6] lg:grid-cols-4">
          <div className="bg-[#F7FAFF] p-4">
            <p className="text-xs text-[#525D70]">
              {lang === 'zh' ? '对比 ¥149 竞品价差' : 'Delta vs. ¥149 Rival'}
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-[#1449B8] tabular-nums">
              {pricing.deltaPctVsCompetitor > 0
                ? `+${pricing.deltaPctVsCompetitor}%`
                : `${pricing.deltaPctVsCompetitor}%`}
            </p>
            <p className="mt-1 font-mono text-xs text-[#7D889B] tabular-nums">
              {pricing.deltaVsCompetitor > 0
                ? `+¥${pricing.deltaVsCompetitor}`
                : `¥${pricing.deltaVsCompetitor}`}
            </p>
          </div>

          <div className="bg-[#F7FAFF] p-4">
            <p className="text-xs text-[#525D70]">
              {lang === 'zh' ? '平台单台扣点' : 'Platform Fee / Unit'}
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold text-[#12151C] tabular-nums">
              ¥{pricing.platformFee.toFixed(1)}
            </p>
            <p className="mt-1 text-xs text-[#7D889B]">
              {lang === 'zh' ? '渠道基础流转费' : 'Channel cut per unit'}
            </p>
          </div>

          <div className="bg-[#F7FAFF] p-4">
            <p className="text-xs text-[#525D70]">
              {lang === 'zh' ? '生态链单台净利' : 'Ecosystem Unit Margin'}
            </p>
            <p
              className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${
                pricing.unitMargin <= 0 ? 'text-rose-600' : 'text-[#12151C]'
              }`}
            >
              ¥{pricing.unitMargin.toFixed(1)}
            </p>
            <p className="mt-1 text-xs text-[#7D889B]">
              {lang === 'zh' ? '扣除 BOM 与平台分成' : 'After BOM & channel cut'}
            </p>
          </div>

          <div className="bg-[#F7FAFF] p-4">
            <p className="text-xs text-[#525D70]">
              {lang === 'zh' ? '综合硬件毛利率' : 'Hardware Gross Margin'}
            </p>
            <p
              className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${
                pricing.grossMarginPct < 20
                  ? 'text-rose-600'
                  : pricing.grossMarginPct >= 28
                    ? 'text-[#1449B8]'
                    : 'text-[#12151C]'
              }`}
            >
              {pricing.grossMarginPct}%
            </p>
            <p className="mt-1 text-xs text-[#7D889B]">
              {lang === 'zh' ? '单台净利 / 零售价' : 'Unit margin / retail price'}
            </p>
          </div>
        </div>
      </div>

      {/* 4-Stage 8-Week Launch Roadmap */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6] sm:grid-cols-2 lg:grid-cols-4">
        {FOUNTAIN_ROADMAP.map((step) => (
          <div key={step.stage} className="bg-[#F7FAFF] p-4.5">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#7D889B]">
              <span className="font-bold text-[#D4830A]">{step.stage}</span>
              <span>{step.weeks}</span>
            </div>
            <p className="mt-1.5 text-sm font-bold text-[#12151C]">
              {t(step.title, lang)}
            </p>
            <p className="mt-1 text-xs leading-[1.68] text-[#525D70]">
              {t(step.detail, lang)}
            </p>
          </div>
        ))}
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '同一套商业账本模型，直接适用于 Token Plan / 订阅分层与算力成本测算',
          en: 'The Exact Same Unit-Economics Discipline Applies to Token Plans & Subscription Tiers',
        }}
        detail={{
          zh: '将 BOM 替换为“单月人均模型推理算力成本”，将平台扣点替换为“应用商店/支付通道分成”，帮助大模型产品营销在 Free 与 Token Plan / Pro 权益分层间算清转化与毛利平衡。',
          en: 'Swap BOM for monthly token/inference cost and channel fee for payment cuts—giving LLM product marketing a clean decision board for Free vs. Token Plan / Pro tier economics.',
        }}
      />
    </div>
  );
}
