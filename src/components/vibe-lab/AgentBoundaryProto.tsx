import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { AGENT_SCENARIOS } from '../../data/portfolioData';
import type {
  AgentPromiseStance,
  AgentRiskTag,
  Lang,
  BiText,
} from '../../types/portfolio';
import {
  detectAgentTaskRisks,
  simulateAgentTrust,
  t,
} from '../../utils/pmmCalculators';
import { AgentTransferBar } from './ProtoBriefStrip';

interface AgentBoundaryProtoProps {
  lang: Lang;
}

type AgentLens = 'boundary' | 'failure' | 'activation';

interface QuickPreset {
  id: string;
  label: BiText;
  taskText: BiText;
  scenarioId?: string;
}

const EXPENSE_PRESET_ID = 'expense-filing';

const QUICK_PRESETS: QuickPreset[] = [
  ...AGENT_SCENARIOS.map((sc) => ({
    id: sc.id,
    label: sc.label,
    taskText: sc.userNeed,
    scenarioId: sc.id,
  })),
  {
    id: EXPENSE_PRESET_ID,
    label: { zh: '发票归集与自动报销', en: 'Receipt & Expense Filing' },
    taskText: {
      zh: '帮我把本月邮箱和微信里的打车、酒店发票全部归集，按公司标准填好报销单并自动提交财务审批。',
      en: 'Collect all taxi and hotel invoices from my email and chats this month, fill out the expense form, and auto-submit to finance.',
    },
  },
];

const RISK_META: Record<
  AgentRiskTag,
  {
    label: BiText;
    failure: BiText;
    guardrail: BiText;
  }
> = {
  financial: {
    label: { zh: '涉及资金 / 票据', en: 'Money / Billing' },
    failure: {
      zh: '金额、退改规则或发票抬头一旦出错即引发不可逆损失，自动提交/扣款客诉代价极高',
      en: 'Wrong totals, cancellation rules, or invoice details create irreversible financial liability',
    },
    guardrail: {
      zh: '在提交付款或财务审批前设置硬性「确认预览卡」，把最终拍板权留在用户指尖',
      en: 'Add a mandatory pre-checkout/pre-submission approval card so the user owns the final tap',
    },
  },
  external_comms: {
    label: { zh: '对外发送 / 沟通', en: 'External Send' },
    failure: {
      zh: '未经确认直接代发消息，哪怕仅有一处事实偏差或语气生硬，也会损害用户个人职业信誉',
      en: 'Auto-sending a single wrong detail or robotic reply damages the user’s personal reputation',
    },
    guardrail: {
      zh: '默认进入「只写草稿不代发」安全模式，支持 1 键改两字后再由本人确认发出',
      en: 'Default to draft-only mode with 1-tap edits before anything leaves the user’s account',
    },
  },
  cross_app: {
    label: { zh: '跨应用 / 跨端执行', en: 'Cross-App Flow' },
    failure: {
      zh: '外部 App 弹窗、验证码或登录态过期随时打断长链路脚本，若无接管提示会让用户以为“卡死”',
      en: 'Third-party popups, CAPTCHAs, or expired sessions break long chains without clear handoff',
    },
    guardrail: {
      zh: '拆解为可视化分步进度，遇到验证码或异常 1 秒高亮「需你接管这一步」避免黑盒焦虑',
      en: 'Expose step-by-step status and hand back control within 1 second on CAPTCHA or login walls',
    },
  },
  privacy: {
    label: { zh: '个人隐私 / 账号授权', en: 'Privacy / Auth' },
    failure: {
      zh: '首用即要求开放全部聊天记录与账号权限，心理门槛过高导致大量新用户在授权页直接流失',
      en: 'Demanding full inbox/chat access upfront scares new users away before task #1 finishes',
    },
    guardrail: {
      zh: '首次任务仅申请最小单源权限（如单个文件夹/近期日程），先跑出可见结果再逐步放权',
      en: 'Request minimum single-source access on run #1—earn deeper permissions after proving value',
    },
  },
};

const ALL_RISK_TAGS: AgentRiskTag[] = [
  'financial',
  'external_comms',
  'cross_app',
  'privacy',
];

const STANCE_OPTIONS: {
  id: AgentPromiseStance;
  label: BiText;
  shortTag: BiText;
  hint: BiText;
}[] = [
  {
    id: 'overpromise',
    label: { zh: '激进全自动口径', en: 'Overpromised Autonomy' },
    shortTag: { zh: '高点击 · 易反噬', en: 'High Click · High Churn' },
    hint: {
      zh: '「一句话全权接管，彻底告别手动操作」',
      en: '"Fully hands-free—takes over everything in one prompt"',
    },
  },
  {
    id: 'vague',
    label: { zh: '模糊泛化 AI 口径', en: 'Vague AI Buzzwords' },
    shortTag: { zh: '记忆点弱 · 预期不清', en: 'Weak Hook · Unclear' },
    hint: {
      zh: '「你的全能智能伙伴，懂你所需、高效赋能」',
      en: '"Your all-in-one smart AI companion for every task"',
    },
  },
  {
    id: 'restrained',
    label: { zh: '克制边界 + 确认节点', en: 'Restrained + Human Gate' },
    shortTag: { zh: '信任优先 · 高留存', en: 'Trust-First · High Retention' },
    hint: {
      zh: '「替你跑完繁琐前期工作，停在关键确认前交给你拍板」',
      en: '"Handles the heavy prep, then pauses before critical actions for your tap"',
    },
  },
];

function shortenTask(raw: string, lang: Lang): string {
  const cleaned = raw.trim().replace(/[。！!.?？]+$/, '');
  if (!cleaned) {
    return lang === 'zh' ? '跨应用整理并推进手头任务' : 'complete your cross-app workflow';
  }
  const limit = lang === 'zh' ? 28 : 54;
  return cleaned.length > limit ? `${cleaned.slice(0, limit)}…` : cleaned;
}

export function AgentBoundaryProto({ lang }: AgentBoundaryProtoProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(QUICK_PRESETS[0].id);
  const [customTaskZh, setCustomTaskZh] = useState<string>(QUICK_PRESETS[0].taskText.zh);
  const [customTaskEn, setCustomTaskEn] = useState<string>(QUICK_PRESETS[0].taskText.en);
  const [isCustomEdited, setIsCustomEdited] = useState<boolean>(false);

  const [promiseStance, setPromiseStance] = useState<AgentPromiseStance>('restrained');
  const [modelReliability, setModelReliability] = useState<number>(68);
  const [hasApprovalGate, setHasApprovalGate] = useState<boolean>(true);
  const [hasSourceCitations, setHasSourceCitations] = useState<boolean>(true);
  const [manualRisks, setManualRisks] = useState<AgentRiskTag[] | null>(null);
  const [agentLens, setAgentLens] = useState<AgentLens>('boundary');

  const taskText = lang === 'zh' ? customTaskZh : customTaskEn;

  const autoDetectedRisks = useMemo(
    () => detectAgentTaskRisks(taskText),
    [taskText],
  );

  const activeRisks = manualRisks ?? autoDetectedRisks;

  const sim = useMemo(
    () =>
      simulateAgentTrust({
        taskText,
        promiseStance,
        modelReliability,
        hasApprovalGate,
        hasSourceCitations,
        manualRisks: activeRisks,
      }),
    [
      taskText,
      promiseStance,
      modelReliability,
      hasApprovalGate,
      hasSourceCitations,
      activeRisks,
    ],
  );

  const matchedScenario = useMemo(() => {
    if (isCustomEdited) return null;
    const preset = QUICK_PRESETS.find((p) => p.id === selectedPresetId);
    if (!preset?.scenarioId) return null;
    return AGENT_SCENARIOS.find((s) => s.id === preset.scenarioId) ?? null;
  }, [isCustomEdited, selectedPresetId]);

  const handleSelectPreset = (preset: QuickPreset) => {
    setSelectedPresetId(preset.id);
    setCustomTaskZh(preset.taskText.zh);
    setCustomTaskEn(preset.taskText.en);
    setIsCustomEdited(false);
    setManualRisks(null);
  };

  const handleTaskInputChange = (nextValue: string) => {
    if (lang === 'zh') {
      setCustomTaskZh(nextValue);
    } else {
      setCustomTaskEn(nextValue);
    }
    setIsCustomEdited(true);
    setManualRisks(null);
  };

  const handleToggleRisk = (tag: AgentRiskTag) => {
    const current = manualRisks ?? autoDetectedRisks;
    const exists = current.includes(tag);
    if (exists) {
      if (current.length <= 1) return; // keep at least one risk dimension active
      setManualRisks(current.filter((item) => item !== tag));
    } else {
      setManualRisks([...current, tag]);
    }
  };

  const handleResetDemo = () => {
    handleSelectPreset(QUICK_PRESETS[0]);
    setPromiseStance('restrained');
    setModelReliability(68);
    setHasApprovalGate(true);
    setHasSourceCitations(true);
  };

  const shortTask = shortenTask(taskText, lang);

  // Live tailored messaging comparison reflecting both stance and typed task
  const activeClaimCopy = useMemo(() => {
    if (promiseStance === 'overpromise') {
      if (matchedScenario) return t(matchedScenario.overpromisedCopy, lang);
      return lang === 'zh'
        ? `「一句话全自动帮你完成“${shortTask}”，全程无需你操心、彻底告别手动操作。」`
        : `"One prompt fully automates '${shortTask}' end-to-end—zero manual steps ever again."`;
    }
    if (promiseStance === 'vague') {
      return lang === 'zh'
        ? `「你的全能 Personal Agent，智能理解并高效赋能“${shortTask}”等各类日常需求。」`
        : `"Your all-in-one Personal Agent—intelligently empowering '${shortTask}' and every daily workflow."`;
    }
    if (matchedScenario) return t(matchedScenario.restrainedCopy, lang);
    return lang === 'zh'
      ? `「替你先跑完“${shortTask}”的资料归集、核对与填表，停在最后确认前等你点一下${hasSourceCitations ? '，每条结果可回溯原文' : ''}。」`
      : `"Handles the prep, checks, and form-filling for '${shortTask}', then pauses right before final submission${hasSourceCitations ? ' with source links attached' : ''}."`;
  }, [promiseStance, matchedScenario, lang, shortTask, hasSourceCitations]);

  const recommendedRestrainedCopy = useMemo(() => {
    if (matchedScenario) return t(matchedScenario.restrainedCopy, lang);
    const hasHighRisk =
      sim.detectedRisks.includes('financial') ||
      sim.detectedRisks.includes('external_comms');
    if (lang === 'zh') {
      return hasHighRisk
        ? `「替你完成“${shortTask}”的跨端整理与草稿准备，关键提交/对外发送前明确暂停等你 1 键拍板，每项附原始出处。」`
        : `「把“${shortTask}”里最耗时的跨应用检索与整理压缩到 1 分钟，输出可核对的结构化草稿由你确认采纳。」`;
    }
    return hasHighRisk
      ? `"Prepares the cross-app legwork and draft for '${shortTask}', pausing cleanly before payment or external send with verifiable sources."`
      : `"Compresses the tedious gathering for '${shortTask}' into a 1-minute verifiable draft ready for your final approval."`;
  }, [matchedScenario, lang, shortTask, sim.detectedRisks]);

  const verdictConfig = {
    trust_collapse: {
      badge: lang === 'zh' ? '高危预期反噬 · 首用易流失' : 'Trust Collapse · High Churn Risk',
      diagnosis:
        lang === 'zh'
          ? '对外话术把用户预期拉得过高，但当前稳定度与高风险动作缺少确认兜底——虽然初期点击吸引度高，一旦首次翻车极易被直接卸载。'
          : 'Marketing hype pushes expectations far above real-world reliability on high-stakes actions—boosting raw clicks while triggering immediate churn on error #1.',
      borderClass: 'border-rose-500/40 bg-rose-950/25',
      textClass: 'text-rose-300',
      barClass: 'bg-rose-500',
      Icon: AlertTriangle,
    },
    friction_watch: {
      badge: lang === 'zh' ? '存在首用摩擦 · 仍需收敛边界' : 'First-Run Friction · Needs Guardrails',
      diagnosis:
        lang === 'zh'
          ? '尚未触发严重反噬，但用户对“能否放心交权”仍有犹豫；建议进一步收敛对外承诺或开启「人工确认闸门 + 原文溯源」拉高信任感。'
          : 'Avoids outright collapse, yet users still hesitate to hand over control. Tighten the promise or turn on approval gates and citations to unlock retention.',
      borderClass: 'border-amber-400/35 bg-amber-950/20',
      textClass: 'text-amber-300',
      barClass: 'bg-amber-400',
      Icon: SlidersHorizontal,
    },
    sweet_spot: {
      badge: lang === 'zh' ? '最佳信任甜点区 · 首用与留存双优' : 'Trust Sweet Spot · High Retention',
      diagnosis:
        lang === 'zh'
          ? '克制边界把预期锚定在当前模型可稳定兑现的区间内，同时保留清晰的省时利益点——兼顾首屏转化与 7 日持续委派留存。'
          : 'Restrained positioning anchors expectations within reliable execution while keeping clear time-saving value—protecting both activation and Day-7 retention.',
      borderClass: 'border-emerald-400/35 bg-emerald-950/20',
      textClass: 'text-emerald-300',
      barClass: 'bg-emerald-400',
      Icon: CheckCircle2,
    },
  }[sim.verdictKey];

  const VerdictIcon = verdictConfig.Icon;

  const formattedGap =
    sim.expectationGap > 0
      ? `+${sim.expectationGap} pt`
      : `${sim.expectationGap} pt`;

  const dynamicCanDemo = matchedScenario
    ? t(matchedScenario.canDemo, lang)
    : lang === 'zh'
      ? `演示环境：预置干净账号与固定权限，一句话触发后台全自动跑完「${shortTask}」并直接完成最终提交。`
      : `In Demo: Pre-authenticated clean accounts complete '${shortTask}' end-to-end with silent auto-submission.`;

  const dynamicCanPromise = matchedScenario
    ? t(matchedScenario.canPromise, lang)
    : lang === 'zh'
      ? `对外承诺：自动完成「${shortTask}」的前置检索、跨端整理与草稿填表，在最终确认前暂停交给你 1 键核对与放行。`
      : `Safe Promise: Automates gathering, cross-app structuring, and form prep for '${shortTask}', pausing before final action for your 1-tap approval.`;

  const dynamicFailures: string[] = matchedScenario
    ? matchedScenario.failureModes.map((fm) => t(fm, lang))
    : sim.detectedRisks.map((tag) => t(RISK_META[tag].failure, lang));

  const dynamicChecklist: string[] = matchedScenario
    ? matchedScenario.firstTaskChecklist.map((item) => t(item, lang))
    : [
        ...sim.detectedRisks.map((tag) => t(RISK_META[tag].guardrail, lang)),
        lang === 'zh'
          ? '以「新用户首次任务完成且愿意采纳结果」而非单纯曝光点击作为落地页实验核心验收指标'
          : 'Optimize landing-page experiments for first-task adoption rate rather than raw ad clicks',
      ].slice(0, 3);

  return (
    <div
      role="tabpanel"
      id="panel-agent"
      aria-labelledby="tab-agent"
      className="space-y-6"
    >
      {/* Header + 1-Click Presets */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium text-blue-400">
            {lang === 'zh'
              ? '阶跃星辰 Personal Agent 专项推演 · 现场可输入任意任务试玩'
              : 'StepFun Personal Agent Interactive Lab · Test Any Task Live'}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
            {lang === 'zh'
              ? 'Personal Agent 承诺边界 × 预期满意度模拟器'
              : 'Personal Agent Promise-Boundary & Trust Simulator'}
          </h3>
        </div>

        <button
          type="button"
          onClick={handleResetDemo}
          className="inline-flex min-h-8 items-center gap-1.5 self-start rounded-lg border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/35 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 lg:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'zh' ? '重置默认场景' : 'Reset'}</span>
        </button>
      </div>

      {/* Live Task Input + Presets + Interactive Risk Detector */}
      <div className="rounded-xl border border-white/12 bg-[#141418] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <label
            htmlFor="agent-task-input"
            className="text-xs font-semibold text-white"
          >
            {lang === 'zh'
              ? '输入任意 Personal Agent 用户委派任务（或点选下方典型场景）'
              : 'Type any Personal Agent delegation task (or pick a preset)'}
          </label>
          <span className="font-mono text-[11px] text-zinc-400">
            {isCustomEdited
              ? lang === 'zh'
                ? '自定义任务实时推演中'
                : 'Live custom task mode'
              : lang === 'zh'
                ? '已载入典型场景 · 可直接改写文字'
                : 'Preset loaded · edit freely'}
          </span>
        </div>

        <div className="mt-2.5">
          <input
            id="agent-task-input"
            type="text"
            value={taskText}
            onChange={(e) => handleTaskInputChange(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '例如：帮我把本月打车和酒店发票归集并提交报销 / 盯住明天机票低价直接下单'
                : 'e.g., Gather my taxi & hotel receipts and submit expense report automatically'
            }
            className="w-full rounded-lg border border-white/15 bg-[#0C0C0F] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/30"
          />
        </div>

        {/* 4 Quick Presets */}
        <div
          role="group"
          aria-label={lang === 'zh' ? '快速填充典型 Agent 任务' : 'Quick preset Agent tasks'}
          className="mt-3 flex flex-wrap items-center gap-1.5"
        >
          <span className="mr-1 text-[11px] text-zinc-500">
            {lang === 'zh' ? '试一试：' : 'Presets:'}
          </span>
          {QUICK_PRESETS.map((preset) => {
            const isActive = !isCustomEdited && selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectPreset(preset)}
                className={`min-h-8 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  isActive
                    ? 'border-white bg-white text-zinc-950'
                    : 'border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white'
                }`}
              >
                {t(preset.label, lang)}
              </button>
            );
          })}
        </div>

        {/* Auto-detected Risk Dimensions (Interactive Toggles) */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-3.5">
          <span className="text-[11px] font-medium text-zinc-400">
            {lang === 'zh'
              ? '自动识别风险面（可点击微调）：'
              : 'Detected risk dimensions (click to toggle):'}
          </span>
          {ALL_RISK_TAGS.map((tag) => {
            const isOn = sim.detectedRisks.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isOn}
                onClick={() => handleToggleRisk(tag)}
                className={`inline-flex min-h-7 items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  isOn
                    ? 'border-blue-400/50 bg-blue-500/15 text-blue-200'
                    : 'border-white/10 bg-transparent text-zinc-500 hover:border-white/25 hover:text-zinc-300'
                }`}
              >
                <span>{t(RISK_META[tag].label, lang)}</span>
                <span className="font-mono text-[10px] opacity-80">
                  {isOn ? 'ON' : 'OFF'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Main Simulator Stage: Controls (Left) + Live Trust Dashboard (Right) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Control Console */}
        <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#141418] p-5 lg:col-span-5">
          {/* 01. Promise Stance */}
          <div>
            <p className="font-mono text-[11px] text-zinc-400">
              {lang === 'zh' ? '01 · 选择对外承诺口径' : '01 · Messaging Stance'}
            </p>
            <div
              role="group"
              aria-label={lang === 'zh' ? '选择对外承诺口径' : 'Select messaging stance'}
              className="mt-2.5 space-y-2"
            >
              {STANCE_OPTIONS.map((opt) => {
                const isSelected = promiseStance === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setPromiseStance(opt.id)}
                    className={`w-full rounded-lg border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                      isSelected
                        ? 'border-white bg-white text-zinc-950'
                        : 'border-white/10 bg-[#101014] text-zinc-200 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold">
                        {t(opt.label, lang)}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          isSelected ? 'text-[#1D4ED8] font-medium' : 'text-zinc-500'
                        }`}
                      >
                        {t(opt.shortTag, lang)}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        isSelected ? 'text-zinc-600' : 'text-zinc-400'
                      }`}
                    >
                      {t(opt.hint, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Model Reliability Slider */}
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="agent-reliability-slider"
                className="font-mono text-[11px] text-zinc-400"
              >
                {lang === 'zh'
                  ? '02 · 当前模型首跑真实稳定度'
                  : '02 · Current Model First-Run Reliability'}
              </label>
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                {modelReliability}%
              </span>
            </div>
            <input
              id="agent-reliability-slider"
              type="range"
              min={40}
              max={95}
              step={1}
              value={modelReliability}
              onChange={(e) => setModelReliability(Number(e.target.value))}
              className="obsidian-range mt-3 w-full"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-zinc-500 tabular-nums">
              <span>{lang === 'zh' ? '40% 早期 Demo' : '40% Early Demo'}</span>
              <span>{lang === 'zh' ? '68% 首版常态' : '68% v1 Baseline'}</span>
              <span>{lang === 'zh' ? '95% 理想稳态' : '95% Ideal'}</span>
            </div>
          </div>

          {/* 03. UX Guardrail Toggles */}
          <div className="border-t border-white/10 pt-4">
            <p className="font-mono text-[11px] text-zinc-400">
              {lang === 'zh' ? '03 · 首用产品兜底机制' : '03 · First-Run UX Guardrails'}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                aria-pressed={hasApprovalGate}
                onClick={() => setHasApprovalGate((prev) => !prev)}
                className={`flex min-h-10 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  hasApprovalGate
                    ? 'border-blue-400/50 bg-blue-500/12 text-white'
                    : 'border-white/10 bg-[#101014] text-zinc-400 hover:border-white/25'
                }`}
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>
                    {lang === 'zh' ? '关键动作前人工确认闸门' : 'Human Approval Gate'}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-semibold shrink-0">
                  {hasApprovalGate
                    ? lang === 'zh'
                      ? '已开启'
                      : 'ON'
                    : lang === 'zh'
                      ? '未开启'
                      : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                aria-pressed={hasSourceCitations}
                onClick={() => setHasSourceCitations((prev) => !prev)}
                className={`flex min-h-10 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  hasSourceCitations
                    ? 'border-blue-400/50 bg-blue-500/12 text-white'
                    : 'border-white/10 bg-[#101014] text-zinc-400 hover:border-white/25'
                }`}
              >
                <span className="inline-flex items-center gap-2 font-medium">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
                  <span>
                    {lang === 'zh' ? '结果附原文溯源 + 一键回退' : 'Source Links + 1-Tap Undo'}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-semibold shrink-0">
                  {hasSourceCitations
                    ? lang === 'zh'
                      ? '已开启'
                      : 'ON'
                    : lang === 'zh'
                      ? '未开启'
                      : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Live Output Stage */}
        <div
          data-testid="agent-sim-output"
          data-verdict={sim.verdictKey}
          className="flex flex-col justify-between gap-5 rounded-xl border border-white/10 bg-[#141418] p-5 lg:col-span-7"
        >
          {/* Dynamic Verdict Banner */}
          <div className={`rounded-xl border p-4 transition-colors ${verdictConfig.borderClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={`inline-flex items-center gap-2 text-xs font-semibold ${verdictConfig.textClass}`}>
                <VerdictIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{verdictConfig.badge}</span>
              </div>
              <div className="flex items-baseline gap-1.5 font-mono text-xs tabular-nums">
                <span className="text-zinc-400">
                  {lang === 'zh' ? '预期落差' : 'Expectation Gap'}
                </span>
                <span className={`font-semibold ${verdictConfig.textClass}`}>
                  {formattedGap}
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-200">
              {verdictConfig.diagnosis}
            </p>
          </div>

          {/* 3 Live Outcome Gauges */}
          <div className="space-y-3.5">
            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="text-zinc-300">
                  {lang === 'zh'
                    ? '落地页点击吸引力（初期流量钩子）'
                    : 'Landing-Page Click Appeal (Initial Hook)'}
                </span>
                <span className="font-mono font-semibold text-zinc-100 tabular-nums">
                  {sim.clickAppeal}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-zinc-400 transition-all duration-300"
                  style={{ width: `${sim.clickAppeal}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-white">
                  {lang === 'zh'
                    ? '新用户首次预期满意度（首用信任兑现）'
                    : 'First-Run Expectation Satisfaction'}
                </span>
                <span className={`font-mono text-sm font-semibold tabular-nums ${verdictConfig.textClass}`}>
                  {sim.firstRunSatisfaction}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full transition-all duration-300 ${verdictConfig.barClass}`}
                  style={{ width: `${sim.firstRunSatisfaction}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-medium text-blue-300">
                  {lang === 'zh'
                    ? '7 日持续委派留存预期（愿交出下一次任务）'
                    : 'Projected Day-7 Delegation Retention'}
                </span>
                <span className="font-mono text-sm font-semibold text-blue-300 tabular-nums">
                  {sim.day7Retention}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full bg-blue-500 transition-all duration-300"
                  style={{ width: `${sim.day7Retention}%` }}
                />
              </div>
            </div>
          </div>

          {/* Live Copy Comparison tailored to current task */}
          <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#0E0E12] p-3.5">
              <p
                className={`text-[11px] font-semibold ${
                  promiseStance === 'overpromise'
                    ? 'text-rose-400'
                    : promiseStance === 'vague'
                      ? 'text-amber-300'
                      : 'text-blue-300'
                }`}
              >
                {lang === 'zh'
                  ? `当前所选口径 · ${t(STANCE_OPTIONS.find((o) => o.id === promiseStance)!.label, lang)}`
                  : `Active Claim · ${t(STANCE_OPTIONS.find((o) => o.id === promiseStance)!.label, lang)}`}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                {activeClaimCopy}
              </p>
            </div>

            <div className="rounded-lg border border-emerald-400/30 bg-[#101C18] p-3.5">
              <p className="text-[11px] font-semibold text-emerald-400">
                {lang === 'zh'
                  ? '建议上线口径 · 守住信任底线'
                  : 'Recommended Launch Copy · Trust-Safe'}
              </p>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-white">
                {recommendedRestrainedCopy}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Lens Deep Dive (Syncs with preset or custom risk detection) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              {
                id: 'boundary',
                label: lang === 'zh' ? '01. 能演示 vs 能承诺' : '01. Can Demo vs. Can Promise',
              },
              {
                id: 'failure',
                label: lang === 'zh' ? '02. 高发失败断点' : '02. Top Failure Modes',
              },
              {
                id: 'activation',
                label: lang === 'zh' ? '03. 首次任务成功清单' : '03. First-Task Checklist',
              },
            ] as const
          ).map((lens) => (
            <button
              key={lens.id}
              type="button"
              aria-pressed={agentLens === lens.id}
              onClick={() => setAgentLens(lens.id)}
              className={`min-h-8 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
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
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#141418] p-4 sm:p-5">
              <p className="text-xs font-semibold text-zinc-400">
                {lang === 'zh' ? '能演示（Demo 理想环境）' : 'Can Demo (Ideal Conditions)'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                {dynamicCanDemo}
              </p>
            </div>
            <div className="rounded-xl border border-blue-400/35 bg-[#131926] p-4 sm:p-5">
              <p className="text-xs font-semibold text-blue-400">
                {lang === 'zh' ? '能承诺（对外可稳定兑现）' : 'Can Promise (Reliable Public Claim)'}
              </p>
              <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                {dynamicCanPromise}
              </p>
            </div>
          </div>
        )}

        {agentLens === 'failure' && (
          <div className="rounded-xl border border-white/10 bg-[#141418] p-4 sm:p-5">
            <p className="text-xs font-semibold text-white">
              {lang === 'zh'
                ? '当前任务最容易触发“首用翻车”的高发断点'
                : 'Highest-Risk First-Run Failure Modes for This Task'}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
              {dynamicFailures.map((line, i) => (
                <li key={line} className="flex gap-2.5">
                  <span className="font-mono text-[11px] font-semibold text-rose-400 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {agentLens === 'activation' && (
          <div className="rounded-xl border border-white/10 bg-[#141418] p-4 sm:p-5">
            <p className="text-xs font-semibold text-white">
              {lang === 'zh'
                ? '围绕「新用户首次使用成功率」的落地页与产品配合建议'
                : 'Landing Page & Onboarding Checklist for First-Task Success'}
            </p>
            <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
              {dynamicChecklist.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-mono text-[11px] font-semibold text-blue-400 tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '把“承诺边界校验”前置到发版评审，而非上线后靠客服救火',
          en: 'Move Promise-Boundary Audits into Pre-Launch Reviews Instead of Post-Launch Damage Control',
        }}
        detail={{
          zh: '面向阶跃星辰 Personal Agent，每次发版前与产研对齐当前稳定度、高风险动作与兜底节点，把「能演示」和「能承诺」拆清，直接保护首用口碑与 7 日持续委派留存。',
          en: 'For StepFun Personal Agent launches, aligning real reliability, risk points, and UX gates before shipping keeps claims honest and directly protects Day-7 delegation retention.',
        }}
      />
    </div>
  );
}
