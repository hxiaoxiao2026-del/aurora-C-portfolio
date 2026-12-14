import { useState } from 'react';
import type { Lang } from '../../types/portfolio';
import { calculateLaunchRisk, t } from '../../utils/pmmCalculators';
import { AgentTransferBar, ProtoBriefStrip } from './ProtoBriefStrip';

interface ConcurrencyRecoveryProtoProps {
  lang: Lang;
}

export function ConcurrencyRecoveryProto({ lang }: ConcurrencyRecoveryProtoProps) {
  const [concurrentProjects, setConcurrentProjects] = useState<number>(4);
  const [vendorStatus, setVendorStatus] = useState<'blocked' | 'recovered'>('blocked');
  const [designSupport, setDesignSupport] = useState<'solo' | 'team'>('solo');

  const launchRisk = calculateLaunchRisk({
    concurrentProjects,
    vendorStatus,
    designSupport,
  });

  const isInitialCrisis =
    concurrentProjects === 4 && vendorStatus === 'blocked' && designSupport === 'solo';

  const riskLabelMap: Record<typeof launchRisk.riskLevel, { zh: string; en: string; tone: string }> = {
    high: { zh: '高风险 · 面临延期', en: 'High Risk · Slip Imminent', tone: 'text-rose-600' },
    moderate: { zh: '可控承压 · 需精简边界', en: 'Moderate Pressure · Scope Tight', tone: 'text-[#D4830A]' },
    low: { zh: '稳态推进 · 按期可控', en: 'Low Risk · On Schedule', tone: 'text-[#1449B8]' },
  };

  const mitigationMap: Record<typeof launchRisk.mitigationKey, { zh: string; en: string }> = {
    replace_vendor: {
      zh: 'BW500 破局动作：停止在原供应商反复返工，直接对齐小米平台负责人明确底线标准，紧急切换战略一级供应商按修订版交付。',
      en: 'BW500 Playbook: Stop sinking cycles into failing vendor revisions—align directly with the Xiaomi platform owner and switch to a tier-1 backup vendor.',
    },
    rebalance_scope: {
      zh: '锁定首屏与核心卖点资产，次要延展物料转入上市后迭代，优先保住国内众筹与海外 Global 同步发布窗口。',
      en: 'Lock hero PDP and core messaging first; defer secondary collateral post-launch to protect domestic + global sync date.',
    },
    on_track: {
      zh: '当前资源与排期匹配，可预留 3–5 天用于海内外素材一致性复检与客服 FAQ 口径统一。',
      en: 'Resources match schedule—allocate 3–5 buffer days for domestic/global asset QA and support FAQ alignment.',
    },
  };

  const clampProjects = (next: number) =>
    setConcurrentProjects(Math.min(4, Math.max(1, next)));

  return (
    <div
      role="tabpanel"
      id="panel-concurrency"
      aria-labelledby="tab-concurrency"
      className="space-y-6"
    >
      <div className="flex flex-col gap-2 border-b border-[#E6EDF6] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[#1449B8]">
            {lang === 'zh'
              ? '源自小米室外摄像机 BW500 · 临危接手与海内外同步上市实战'
              : 'GROUNDED IN XIAOMI OUTDOOR CAMERA BW500 · CRISIS TAKEOVER & GLOBAL SYNC'}
          </p>
          <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
            {lang === 'zh'
              ? '多项目并发负载与供应商合规解危推演器'
              : 'Multi-SKU Concurrency & Vendor Compliance Recovery Simulator'}
          </h3>
        </div>
        {!isInitialCrisis && (
          <button
            type="button"
            onClick={() => {
              setConcurrentProjects(4);
              setVendorStatus('blocked');
              setDesignSupport('solo');
            }}
            className="self-start rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-semibold text-[#525D70] whitespace-nowrap transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 sm:self-auto"
          >
            {lang === 'zh' ? '重置至初始危机场景' : 'Replay Initial Crisis'}
          </button>
        )}
      </div>

      <ProtoBriefStrip
        lang={lang}
        columns={[
          {
            label: { zh: '01 · 项目背景', en: '01 · Context' },
            title: { zh: 'S 级安防旗舰海内外同步发', en: 'S-Tier Domestic + Global Sync' },
            body: {
              zh: '因团队人员变动中途临危接手，且手头同期并行推进包括车载 S 级 X800 在内的 4 款新品。',
              en: 'Took over mid-flight during a staffing shift while simultaneously running 3 other launches including S-tier X800.',
            },
          },
          {
            label: { zh: '02 · 攻坚难点', en: '02 · Challenge' },
            title: { zh: '提前 1 个月 + 供应商渲染受阻', en: '1-Month Pull-Forward + Vendor Failure' },
            body: {
              zh: '上市排期被压缩 1 个月且需同时交付国内与 Global 双套素材，叠加原供应商 3D 材质瑕疵导致审核受阻。',
              en: 'Schedule compressed by 1 month across CN + Global assets while the original 3D vendor failed compliance review.',
            },
          },
          {
            label: { zh: '03 · 破局解法', en: '03 · Resolution' },
            title: { zh: '上报分流 + 直连平台果断换商', en: 'Escalate Support + Swap Vendor' },
            body: {
              zh: '向上对齐优先级抽调核心人手分担并发负载，同时直连小米 BW500 负责人果断切换战略一级供应商，按期无差错上市。',
              en: 'Escalated to rebalance workload with senior support and aligned directly with Xiaomi lead to swap in a tier-1 vendor on time.',
            },
          },
        ]}
      />

      {/* 3-Column Controls Deck */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6] lg:grid-cols-3">
        {/* Control 1: Concurrent SKUs */}
        <div className="bg-[#F7FAFF] p-5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="sku-slider" className="text-xs font-bold text-[#12151C]">
              {lang === 'zh' ? '1. 同期并发负责新品数' : '1. Concurrent SKUs Owned'}
            </label>
            <span className="font-mono text-base font-bold text-[#1449B8] tabular-nums">
              {lang === 'zh' ? `${concurrentProjects} 款` : `${concurrentProjects} SKU${concurrentProjects > 1 ? 's' : ''}`}
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2.5">
            <button
              type="button"
              aria-label={lang === 'zh' ? '减少并发项目数' : 'Decrease concurrent SKUs'}
              onClick={() => clampProjects(concurrentProjects - 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              -
            </button>
            <input
              id="sku-slider"
              type="range"
              min={1}
              max={4}
              step={1}
              value={concurrentProjects}
              onChange={(e) => setConcurrentProjects(Number(e.target.value))}
              className="gallery-range w-full"
            />
            <button
              type="button"
              aria-label={lang === 'zh' ? '增加并发项目数' : 'Increase concurrent SKUs'}
              onClick={() => clampProjects(concurrentProjects + 1)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white font-mono text-sm font-semibold text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
            >
              +
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '含 S 级车载 X800 等多条线并行推进（1–4 款）'
              : 'Parallel lines including S-tier X800 dashcam (1–4 SKUs)'}
          </p>
        </div>

        {/* Control 2: Vendor Compliance Status */}
        <div className="bg-[#F7FAFF] p-5">
          <p className="text-xs font-bold text-[#12151C]">
            {lang === 'zh' ? '2. 核心 3D / 视觉供应商状态' : '2. Core 3D / Visual Vendor'}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-full border border-[#DCE6F5] bg-white p-1">
            <button
              type="button"
              aria-pressed={vendorStatus === 'blocked'}
              onClick={() => setVendorStatus('blocked')}
              className={`min-h-8 rounded-full px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                vendorStatus === 'blocked'
                  ? 'bg-rose-600 text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {lang === 'zh' ? '原商审核受阻' : 'Vendor Blocked'}
            </button>
            <button
              type="button"
              aria-pressed={vendorStatus === 'recovered'}
              onClick={() => setVendorStatus('recovered')}
              className={`min-h-8 rounded-full px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                vendorStatus === 'recovered'
                  ? 'bg-[#12151C] text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {lang === 'zh' ? '切换战略一级商' : 'Tier-1 Backup'}
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '原合作商渲染瑕疵卡死平台审核节点'
              : 'Original render defects stalled Xiaomi platform approval'}
          </p>
        </div>

        {/* Control 3: Team Support */}
        <div className="bg-[#F7FAFF] p-5">
          <p className="text-xs font-bold text-[#12151C]">
            {lang === 'zh' ? '3. 内部视觉协作带宽' : '3. Internal Execution Support'}
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1 rounded-full border border-[#DCE6F5] bg-white p-1">
            <button
              type="button"
              aria-pressed={designSupport === 'solo'}
              onClick={() => setDesignSupport('solo')}
              className={`min-h-8 rounded-full px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                designSupport === 'solo'
                  ? 'bg-[#12151C] text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {lang === 'zh' ? '单人超载推进' : 'Solo Overload'}
            </button>
            <button
              type="button"
              aria-pressed={designSupport === 'team'}
              onClick={() => setDesignSupport('team')}
              className={`min-h-8 rounded-full px-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                designSupport === 'team'
                  ? 'bg-[#1449B8] text-white'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              {lang === 'zh' ? '跨组协调支援' : 'Team Rebalanced'}
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-[#7D889B]">
            {lang === 'zh'
              ? '上报管理层重排优先级并抽调视觉骨干支援'
              : 'Escalated to reprioritize and bring in senior visual support'}
          </p>
        </div>
      </div>

      {/* Live Risk Readout + One-Click Management Intervention Buttons */}
      <div className="grid grid-cols-1 gap-6 rounded-[20px] border border-[#E6EDF6] bg-white p-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xs font-semibold text-[#7D889B]">
              {lang === 'zh' ? '当前交付周期与品质压力' : 'Delivery & Quality Pressure Index'}
            </p>
            <p className={`text-xs font-bold ${riskLabelMap[launchRisk.riskLevel].tone}`}>
              {t(riskLabelMap[launchRisk.riskLevel], lang)}
            </p>
          </div>

          <div className="mt-2.5 flex items-baseline gap-3">
            <span className="font-mono text-4xl font-bold text-[#12151C] tabular-nums">
              {launchRisk.pressureScore}
            </span>
            <span className="font-mono text-sm text-[#7D889B] tabular-nums">/ 100</span>
            <span className="ml-auto font-mono text-sm font-bold text-[#1449B8] tabular-nums">
              {launchRisk.scheduleSlipWeeks === 0
                ? lang === 'zh'
                  ? '排期滑移：0 周（按期）'
                  : 'Slip: 0 wks (On Time)'
                : lang === 'zh'
                  ? `排期风险：+${launchRisk.scheduleSlipWeeks} 周`
                  : `Slip Risk: +${launchRisk.scheduleSlipWeeks} wk${launchRisk.scheduleSlipWeeks > 1 ? 's' : ''}`}
            </span>
          </div>

          <div
            aria-hidden="true"
            className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#EDF3FC]"
          >
            <div
              className={`h-full transition-all duration-220 ${
                launchRisk.riskLevel === 'high'
                  ? 'bg-rose-600'
                  : launchRisk.riskLevel === 'moderate'
                    ? 'bg-[#D4830A]'
                    : 'bg-[#1449B8]'
              }`}
              style={{ width: `${launchRisk.pressureScore}%` }}
            />
          </div>

          <div className="mt-4 rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] px-4 py-3">
            <p className="text-[11px] font-semibold text-[#7D889B]">
              {lang === 'zh' ? '海内外物料合规状态' : 'Domestic & Global Compliance Status'}
            </p>
            <p
              className={`mt-1 text-xs font-bold ${
                vendorStatus === 'blocked' ? 'text-rose-600' : 'text-[#1449B8]'
              }`}
            >
              {vendorStatus === 'blocked'
                ? lang === 'zh'
                  ? '审核受阻 · 原供应商 3D 渲染材质未过小米 S 级标准'
                  : 'Blocked · Original 3D vendor failed Xiaomi S-tier material review'
                : lang === 'zh'
                  ? '审核通过 · 战略供应商按修订标准同步交付国内 + Global 物料'
                  : 'Cleared · Tier-1 backup vendor shipping CN + Global assets to spec'}
            </p>
          </div>
        </div>

        {/* One-Click Crisis Intervention Actions */}
        <div className="flex flex-col justify-between border-t border-[#E6EDF6] pt-5 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <div>
            <p className="text-xs font-bold text-[#12151C]">
              {lang === 'zh'
                ? '一键执行 BW500 真实解危动作'
                : 'Execute Actual BW500 Recovery Moves'}
            </p>
            <p className="mt-1 text-xs text-[#525D70]">
              {lang === 'zh'
                ? '点击下方真实操盘动作，实时观察并发压力与排期滑移如何被压回可控区间'
                : 'Click each leadership action below to see how pressure and slip risk drop in real time'}
            </p>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => setDesignSupport('team')}
                aria-pressed={designSupport === 'team'}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-full border px-5 py-2.5 text-left text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                  designSupport === 'team'
                    ? 'border-[#C8D8EE] bg-[#EDF3FC] text-[#1449B8]'
                    : 'border-[#12151C] bg-[#12151C] text-white hover:bg-[#1449B8] hover:border-[#1449B8]'
                }`}
              >
                <span>
                  {lang === 'zh'
                    ? '01. 上报领导重排优先级，协调核心人手支援'
                    : '01. Escalate priorities & bring in team support'}
                </span>
                <span className="font-mono text-[11px] whitespace-nowrap shrink-0">
                  {designSupport === 'team'
                    ? lang === 'zh'
                      ? '已执行'
                      : 'Applied'
                    : lang === 'zh'
                      ? '点击执行 →'
                      : 'Apply →'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setVendorStatus('recovered')}
                aria-pressed={vendorStatus === 'recovered'}
                className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-full border px-5 py-2.5 text-left text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                  vendorStatus === 'recovered'
                    ? 'border-[#C8D8EE] bg-[#EDF3FC] text-[#1449B8]'
                    : 'border-[#1449B8] bg-[#1449B8] text-white hover:bg-[#0E3791]'
                }`}
              >
                <span>
                  {lang === 'zh'
                    ? '02. 直连小米负责人，果断切换战略一级供应商'
                    : '02. Align Xiaomi lead & swap to tier-1 backup vendor'}
                </span>
                <span className="font-mono text-[11px] whitespace-nowrap shrink-0">
                  {vendorStatus === 'recovered'
                    ? lang === 'zh'
                      ? '已执行'
                      : 'Applied'
                    : lang === 'zh'
                      ? '点击执行 →'
                      : 'Apply →'}
                </span>
              </button>
            </div>
          </div>

          <p className="mt-4 text-xs leading-[1.7] text-[#525D70]">
            {t(mitigationMap[launchRisk.mitigationKey], lang)}
          </p>
        </div>
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '高不确定性与高频发版节奏下的“止损决策 + 跨团队兜底交付”',
          en: 'Fast Risk Triage & Cross-Functional Delivery Under Rapid AI Release Cycles',
        }}
        detail={{
          zh: 'AI 模型与 Personal Agent 功能迭代快、排期变化频繁；面对依赖方卡点不内耗返工，能够快速向上对齐优先级、切换执行路径并守住发布窗口。',
          en: 'AI model and Personal Agent timelines shift constantly—instead of stalling on blocked dependencies, I escalate priorities early, reroute execution, and protect launch dates.',
        }}
      />
    </div>
  );
}
