import { useState } from 'react';
import { AGENT_SCENARIOS } from '../../data/portfolioData';
import type { Lang } from '../../types/portfolio';
import { t } from '../../utils/pmmCalculators';
import { AgentTransferBar } from './ProtoBriefStrip';

interface AgentBoundaryProtoProps {
  lang: Lang;
}

type AgentLens = 'boundary' | 'copy' | 'activation';

const SCENARIO_RELIABILITY: Record<
  string,
  { demoRate: number; rawFirstTry: number; guardedFirstTry: number }
> = {
  'weekly-brief': { demoRate: 96, rawFirstTry: 48, guardedFirstTry: 89 },
  'travel-compare': { demoRate: 92, rawFirstTry: 34, guardedFirstTry: 86 },
  'inbox-triage': { demoRate: 94, rawFirstTry: 41, guardedFirstTry: 88 },
};

export function AgentBoundaryProto({ lang }: AgentBoundaryProtoProps) {
  const [scenarioId, setScenarioId] = useState<string>(AGENT_SCENARIOS[0].id);
  const [agentLens, setAgentLens] = useState<AgentLens>('boundary');

  const activeScenario =
    AGENT_SCENARIOS.find((s) => s.id === scenarioId) ?? AGENT_SCENARIOS[0];
  const reliability =
    SCENARIO_RELIABILITY[activeScenario.id] ?? SCENARIO_RELIABILITY['weekly-brief'];

  return (
    <div
      role="tabpanel"
      id="panel-agent"
      aria-labelledby="tab-agent"
      className="space-y-6"
    >
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-medium text-blue-400">
            {lang === 'zh'
              ? '阶跃星辰 Personal Agent 专项推演 · 区分「能演示」与「能承诺」'
              : 'StepFun Personal Agent Study · "Can Demo vs. Can Promise"'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white">
            {lang === 'zh'
              ? 'Personal Agent 核心任务场景的对外承诺边界校验'
              : 'Personal Agent Messaging Restraint & Boundary Checker'}
          </h3>
        </div>

        {/* Scenario Selector */}
        <div
          role="group"
          aria-label={lang === 'zh' ? '选择 Personal Agent 任务场景' : 'Select Personal Agent Scenario'}
          className="flex flex-wrap gap-1 rounded-lg border border-white/10 bg-white/[0.05] p-1"
        >
          {AGENT_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              aria-pressed={scenarioId === sc.id}
              onClick={() => setScenarioId(sc.id)}
              className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                scenarioId === sc.id
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {t(sc.label, lang)}
            </button>
          ))}
        </div>
      </div>

      {/* User Delegation Intent + Trust-Gap Visual Meter */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 lg:grid-cols-12">
        <div className="bg-[#141418] p-5 lg:col-span-7">
          <p className="text-xs font-medium text-zinc-400">
            {lang === 'zh' ? '用户真实委派意图' : 'Real User Delegation Intent'}
          </p>
          <p className="mt-2 text-sm font-medium leading-relaxed text-white">
            {t(activeScenario.userNeed, lang)}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            {lang === 'zh'
              ? '核心判断：Demo 追求“全自动惊艳感”，而对外产品营销必须守住“新用户首次执行可稳定兑现”的信任底线。'
              : 'Key principle: Demos optimize for autonomous wow-factor, whereas product marketing must protect first-run reliability and user control.'}
          </p>
        </div>

        <div className="bg-[#141418] p-5 lg:col-span-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs font-medium text-zinc-400">
              {lang === 'zh' ? '期望落差示意（推演模型）' : 'Expectation Gap Model (Illustrative)'}
            </p>
            <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
              {lang === 'zh' ? '首用可控度' : 'First-Run Control'}
            </span>
          </div>
          <div className="mt-3.5 space-y-3">
            <div>
              <div className="flex justify-between text-xs">
                <span className="text-zinc-300">
                  {lang === 'zh' ? 'Demo 理想环境表现' : 'Demo Ideal Environment'}
                </span>
                <span className="font-mono font-medium text-zinc-200 tabular-nums">
                  {reliability.demoRate}%
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-zinc-400 transition-all duration-200"
                  style={{ width: `${reliability.demoRate}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="text-rose-400">
                  {lang === 'zh' ? '过度承诺全自动 · 首次满意预期' : 'Overpromised Auto · First-Run Trust'}
                </span>
                <span className="font-mono font-medium text-rose-400 tabular-nums">
                  {reliability.rawFirstTry}%
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-rose-500 transition-all duration-200"
                  style={{ width: `${reliability.rawFirstTry}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-blue-400">
                  {lang === 'zh' ? '克制边界 + 确认节点 · 首次满意预期' : 'Restrained Claim + Approval Gate'}
                </span>
                <span className="font-mono font-semibold text-blue-400 tabular-nums">
                  {reliability.guardedFirstTry}%
                </span>
              </div>
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-blue-500 transition-all duration-200"
                  style={{ width: `${reliability.guardedFirstTry}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Inspection Lens Controls */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            {
              id: 'boundary',
              label: lang === 'zh' ? '01. 能演示 vs 能承诺' : '01. Can Demo vs. Can Promise',
            },
            {
              id: 'copy',
              label: lang === 'zh' ? '02. 话术克制改写对比' : '02. Overpromise vs. Restrained Copy',
            },
            {
              id: 'activation',
              label: lang === 'zh' ? '03. 首次任务成功清单' : '03. First-Task Success Checklist',
            },
          ] as const
        ).map((lens) => (
          <button
            key={lens.id}
            type="button"
            aria-pressed={agentLens === lens.id}
            onClick={() => setAgentLens(lens.id)}
            className={`min-h-9 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
              agentLens === lens.id
                ? 'border-white bg-white text-zinc-950'
                : 'border-white/15 bg-white/[0.03] text-zinc-300 hover:border-white/35 hover:text-white'
            }`}
          >
            {lens.label}
          </button>
        ))}
      </div>

      {agentLens === 'boundary' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#141418] p-5">
            <p className="text-xs font-semibold text-zinc-400">
              {lang === 'zh' ? '能演示（Demo 理想环境）' : 'Can Demo (Ideal Conditions)'}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
              {t(activeScenario.canDemo, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-blue-400/40 bg-[#141926] p-5">
            <p className="text-xs font-semibold text-blue-400">
              {lang === 'zh' ? '能承诺（对外可稳定兑现）' : 'Can Promise (Reliable Public Claim)'}
            </p>
            <p className="mt-2.5 text-sm font-medium leading-relaxed text-white">
              {t(activeScenario.canPromise, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#141418] p-5">
            <p className="text-xs font-semibold text-zinc-200">
              {lang === 'zh' ? '任务为什么会失败（高发断点）' : 'Why the Task Fails (Failure Modes)'}
            </p>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-zinc-400">
              {activeScenario.failureModes.map((fm) => (
                <li key={fm.en} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                  <span>{t(fm, lang)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {agentLens === 'copy' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#141418] p-5">
            <p className="text-xs font-semibold text-rose-400">
              {lang === 'zh' ? '不该说 · 过度承诺话术' : 'Avoid · Overpromised AI Hype'}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
              {t(activeScenario.overpromisedCopy, lang)}
            </p>
          </div>
          <div className="rounded-xl border border-emerald-400/35 bg-[#121D1A] p-5">
            <p className="text-xs font-semibold text-emerald-400">
              {lang === 'zh' ? '应该说 · 普通人一听就懂的克制主张' : 'Ship This · Plain-Language Restrained Positioning'}
            </p>
            <p className="mt-2.5 text-base font-medium leading-relaxed text-white">
              {t(activeScenario.restrainedCopy, lang)}
            </p>
          </div>
        </div>
      )}

      {agentLens === 'activation' && (
        <div className="rounded-xl border border-white/10 bg-[#141418] p-5">
          <p className="text-xs font-semibold text-white">
            {lang === 'zh'
              ? '围绕「新用户首次使用成功率」的落地页与产品配合建议'
              : 'Landing Page + Onboarding Checklist for First-Task Success'}
          </p>
          <ol className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300">
            {activeScenario.firstTaskChecklist.map((step, i) => (
              <li key={step.en} className="flex gap-3">
                <span className="pt-0.5 font-mono text-xs font-semibold text-blue-400 tabular-nums">
                  0{i + 1}.
                </span>
                <span>{t(step, lang)}</span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '把“承诺边界校验”前置到发版评审，而非上线后靠客服救火',
          en: 'Move Promise-Boundary Audits into Pre-Launch Reviews Instead of Post-Launch Damage Control',
        }}
        detail={{
          zh: '面向阶跃星辰 Personal Agent，每次发版前同步输出「对外主话术 + 高发失败断点 + 首次引导降噪方案」，直接保护次日与 7 日持续委派留存。',
          en: 'For StepFun Personal Agent launches, pairing core messaging with explicit failure modes and first-task guardrails directly protects Day-1 and Day-7 delegation retention.',
        }}
      />
    </div>
  );
}
