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
    label: { zh: '批量图片去背景并统一色板', en: 'Batch Background Removal & Palette Sync' },
    taskText: {
      zh: '把这 50 张商品静物图批量去背景，统一成冷白高光电商色板并直接导出投放物料包。',
      en: 'Batch-remove backgrounds across 50 product stills, unify them to a crisp studio palette, and export ad-ready packs.',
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
    label: { zh: '涉及版权 / IP 授权', en: 'Copyright / IP Rights' },
    failure: {
      zh: '生成画面或音频若触发未授权字体、品牌 Logo 变形或第三方 IP 版权风险，直接商用极易引发法务与客诉事故',
      en: 'Unlicensed fonts, warped brand logos, or third-party IP artifacts create severe legal liability if shipped directly',
    },
    guardrail: {
      zh: '在商用导出前设置硬性「授权素材核验与终审预览卡」，确保仅使用已授权品牌资产并由人拍板导出',
      en: 'Add a mandatory pre-export rights check & preview card so only cleared brand assets leave the workspace',
    },
  },
  external_comms: {
    label: { zh: '对外发布 / 投放', en: 'Public Release / Ad Spend' },
    failure: {
      zh: '未经人工质检直接自动发布到社媒或投放渠道，一处穿帮镜头或事实错误就会拉低品牌口碑与转化',
      en: 'Auto-publishing unreviewed clips or copy to social/ad channels damages brand credibility on a single artifact',
    },
    guardrail: {
      zh: '默认输出「可编辑草稿与分镜包」而非直接代发，支持 1 键微调文案或替换镜头后再由人确认发布',
      en: 'Default to editable drafts and storyboard packs with 1-tap tweaks before anything goes live publicly',
    },
  },
  cross_app: {
    label: { zh: '跨工具长任务执行', en: 'Multi-Tool Long Tasks' },
    failure: {
      zh: '多步调用仓库、测试环境或外部工具链时易因超时、依赖冲突或环境变化中断，黑盒等待会直接劝退用户',
      en: 'Multi-step repo, test, or tool chains stall on timeouts or dependency shifts—opaque waits drive instant drop-off',
    },
    guardrail: {
      zh: '拆解为可视化分步进度与 diff 日志，遇到环境异常 1 秒高亮「需你接管这一步」避免黑盒焦虑',
      en: 'Expose step-by-step execution logs and diffs, handing back control in 1 second whenever a tool step blocks',
    },
  },
  privacy: {
    label: { zh: '素材 / 角色记忆边界', en: 'Asset & Persona Memory' },
    failure: {
      zh: '首用即要求开放整个代码库或全量私有素材，或长对话中角色记忆串线，都会瞬间打破用户信任与沉浸感',
      en: 'Demanding full repo/asset access upfront—or leaking character memory across turns—breaks trust and immersion',
    },
    guardrail: {
      zh: '首次任务仅申请最小单目录/单素材权限，并明确标注记忆生效范围，先跑出可见结果再逐步放权',
      en: 'Request minimum single-folder or single-asset scope on run #1 and clarify memory boundaries before scaling up',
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
      zh: '「一句话出片，彻底告别拍摄与剪辑」',
      en: '"One prompt ships final footage—goodbye shoots and edits"',
    },
  },
  {
    id: 'vague',
    label: { zh: '模糊泛化 AI 口径', en: 'Vague AI Buzzwords' },
    shortTag: { zh: '记忆点弱 · 预期不清', en: 'Weak Hook · Unclear' },
    hint: {
      zh: '「全能大模型创作伙伴，懂你所需、高效赋能」',
      en: '"Your all-in-one AI creation partner for every workflow"',
    },
  },
  {
    id: 'restrained',
    label: { zh: '克制边界 + 确认节点', en: 'Restrained + Human Gate' },
    shortTag: { zh: '信任优先 · 高留存', en: 'Trust-First · High Retention' },
    hint: {
      zh: '「替你跑完生成与初剪，关键镜头与交付留给你拍板」',
      en: '"Handles generation and rough cuts; you own the final cut & sign-off"',
    },
  },
];

function shortenTask(raw: string, lang: Lang): string {
  const cleaned = raw.trim().replace(/[。！!.?？]+$/, '');
  if (!cleaned) {
    return lang === 'zh' ? '完成本次生成与执行任务' : 'complete your generation or execution task';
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
      if (current.length <= 1) return;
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

  const activeClaimCopy = useMemo(() => {
    if (promiseStance === 'overpromise') {
      if (matchedScenario) return t(matchedScenario.overpromisedCopy, lang);
      return lang === 'zh'
        ? `「一句话全自动帮你完成“${shortTask}”，全程无需你操心、彻底告别手动操作。」`
        : `"One prompt fully automates '${shortTask}' end-to-end—zero manual steps ever again."`;
    }
    if (promiseStance === 'vague') {
      return lang === 'zh'
        ? `「你的全能大模型产品，智能理解并高效赋能“${shortTask}”等各类创作与执行需求。」`
        : `"Your all-in-one LLM product—intelligently empowering '${shortTask}' and every creative or coding workflow."`;
    }
    if (matchedScenario) return t(matchedScenario.restrainedCopy, lang);
    return lang === 'zh'
      ? `「替你先跑完“${shortTask}”的生成、批量处理与初检，停在导出或发布前等你确认${hasSourceCitations ? '，每步变更可回溯比对' : ''}。」`
      : `"Handles the generation, batch prep, and checks for '${shortTask}', pausing before export or release${hasSourceCitations ? ' with full diff & source previews' : ''}."`;
  }, [promiseStance, matchedScenario, lang, shortTask, hasSourceCitations]);

  const recommendedRestrainedCopy = useMemo(() => {
    if (matchedScenario) return t(matchedScenario.restrainedCopy, lang);
    const hasHighRisk =
      sim.detectedRisks.includes('financial') ||
      sim.detectedRisks.includes('external_comms');
    if (lang === 'zh') {
      return hasHighRisk
        ? `「替你完成“${shortTask}”的素材生成与初剪准备，商用导出/对外投放前明确暂停等你 1 键拍板，每项附可核对预览。」`
        : `「把“${shortTask}”里最耗时的生成与多工具处理压缩到 1 分钟，输出可核对的成片或代码草稿由你确认采纳。」`;
    }
    return hasHighRisk
      ? `"Prepares the generation and batch legwork for '${shortTask}', pausing cleanly before commercial export or release with verifiable previews."`
      : `"Compresses the heavy generation and multi-tool work for '${shortTask}' into a 1-minute verifiable draft ready for your sign-off."`;
  }, [matchedScenario, lang, shortTask, sim.detectedRisks]);

  const verdictConfig = {
    trust_collapse: {
      badge: lang === 'zh' ? '高危预期反噬 · 首用易流失' : 'Trust Collapse · High Churn Risk',
      diagnosis:
        lang === 'zh'
          ? '对外话术把用户预期拉得过高，但当前稳定度与高风险动作缺少确认兜底——虽然初期点击吸引度高，一旦首次翻车极易被直接卸载。'
          : 'Marketing hype pushes expectations far above real-world reliability on high-stakes actions—boosting raw clicks while triggering immediate churn on error #1.',
      borderClass: 'border-rose-200 bg-rose-50/80',
      textClass: 'text-rose-700',
      barClass: 'bg-rose-600',
      Icon: AlertTriangle,
    },
    friction_watch: {
      badge: lang === 'zh' ? '存在首用摩擦 · 仍需收敛边界' : 'First-Run Friction · Needs Guardrails',
      diagnosis:
        lang === 'zh'
          ? '尚未触发严重反噬，但用户对“能否放心交权”仍有犹豫；建议进一步收敛对外承诺或开启「人工确认闸门 + 原文溯源」拉高信任感。'
          : 'Avoids outright collapse, yet users still hesitate to hand over control. Tighten the promise or turn on approval gates and citations to unlock retention.',
      borderClass: 'border-amber-200 bg-amber-50/80',
      textClass: 'text-[#B36B04]',
      barClass: 'bg-[#D4830A]',
      Icon: SlidersHorizontal,
    },
    sweet_spot: {
      badge: lang === 'zh' ? '最佳信任甜点区 · 首用与留存双优' : 'Trust Sweet Spot · High Retention',
      diagnosis:
        lang === 'zh'
          ? '克制边界把预期锚定在当前模型可稳定兑现的区间内，同时保留清晰的省时利益点——兼顾首屏转化与 7 日持续委派留存。'
          : 'Restrained positioning anchors expectations within reliable execution while keeping clear time-saving value—protecting both activation and Day-7 retention.',
      borderClass: 'border-[#C8D8EE] bg-[#EDF3FC]',
      textClass: 'text-[#1449B8]',
      barClass: 'bg-[#1449B8]',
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
      ? `演示环境：预置干净素材与固定模板，一句话触发后台全自动跑完「${shortTask}」并直接导出商用成品。`
      : `In Demo: Clean sample assets and locked templates complete '${shortTask}' end-to-end with one-click export.`;

  const dynamicCanPromise = matchedScenario
    ? t(matchedScenario.canPromise, lang)
    : lang === 'zh'
      ? `对外承诺：自动完成「${shortTask}」的批量生成、初检与版本整理，在最终导出或对外发布前暂停交给你 1 键核对与放行。`
      : `Safe Promise: Automates batch generation, checks, and draft prep for '${shortTask}', pausing before export or release for your 1-tap approval.`;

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
      {/* Header + Reset */}
      <div className="flex flex-col gap-4 border-b border-[#E6EDF6] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-xs font-semibold text-[#1449B8]">
            {lang === 'zh'
              ? '大模型产品专项推演 · 现场可输入任意任务试玩'
              : 'LLM PRODUCT INTERACTIVE LAB · TEST ANY TASK LIVE'}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
              {lang === 'zh'
                ? '大模型产品「承诺边界 × 预期满意度」模拟器'
                : 'LLM Product Promise-Boundary & Trust Simulator'}
            </h3>
            <span className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#525D70]">
              {lang === 'zh' ? '示意模型 · 非实测' : 'Illustrative Model · Non-Empirical'}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleResetDemo}
          className="inline-flex min-h-9 items-center gap-1.5 self-start rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-semibold text-[#525D70] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] lg:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'zh' ? '重置默认场景' : 'Reset'}</span>
        </button>
      </div>

      {/* Live Task Input + Presets + Interactive Risk Detector */}
      <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label
            htmlFor="agent-task-input"
            className="text-xs font-bold text-[#12151C]"
          >
            {lang === 'zh'
              ? '输入任意大模型产品用户下达的生成 / 执行任务（或点选下方典型场景）'
              : 'Type any LLM product generation or execution task (or pick a preset)'}
          </label>
          <span className="font-mono text-[11px] text-[#7D889B]">
            {isCustomEdited
              ? lang === 'zh'
                ? '自定义任务实时推演中'
                : 'Live custom task mode'
              : lang === 'zh'
                ? '已载入典型场景 · 可直接改写文字'
                : 'Preset loaded · edit freely'}
          </span>
        </div>

        <div className="mt-3">
          <input
            id="agent-task-input"
            type="text"
            value={taskText}
            onChange={(e) => handleTaskInputChange(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '例如：用海螺生成 15s 雨夜东京商业素材 / 让 MiniMax Agent 读仓库改 bug 跑测试提 PR'
                : 'e.g., Generate a 15s rainy Tokyo ad clip in Hailuo / Ask MiniMax Agent to fix a bug & open a PR'
            }
            className="w-full rounded-xl border border-[#DCE6F5] bg-white px-4 py-2.5 text-sm text-[#12151C] placeholder:text-[#7D889B] transition-colors focus:border-[#1449B8] focus:outline-none focus:ring-2 focus:ring-[#1449B8]/20"
          />
        </div>

        {/* 4 Quick Presets */}
        <div
          role="group"
          aria-label={lang === 'zh' ? '快速填充典型 Agent 任务' : 'Quick preset Agent tasks'}
          className="mt-3 flex flex-wrap items-center gap-2"
        >
          <span className="text-[11px] font-medium text-[#7D889B]">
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
                className={`min-h-8 rounded-full border px-3.5 py-1 text-xs font-semibold transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  isActive
                    ? 'border-[#12151C] bg-[#12151C] text-white'
                    : 'border-[#DCE6F5] bg-white text-[#525D70] hover:border-[#1449B8] hover:text-[#1449B8]'
                }`}
              >
                {t(preset.label, lang)}
              </button>
            );
          })}
        </div>

        {/* Auto-detected Risk Dimensions */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#E6EDF6] pt-3.5">
          <span className="text-[11px] font-medium text-[#7D889B]">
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
                className={`inline-flex min-h-7 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  isOn
                    ? 'border-[#1449B8]/35 bg-[#EDF3FC] text-[#1449B8]'
                    : 'border-[#E6EDF6] bg-white text-[#7D889B] hover:border-[#C8D8EE] hover:text-[#12151C]'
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

      {/* Main Simulator Stage: Controls (Left) + Live Trust Dashboard (Right) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Control Console */}
        <div className="flex flex-col justify-between gap-5 rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 lg:col-span-5">
          {/* 01. Promise Stance */}
          <div>
            <p className="font-mono text-[11px] font-bold text-[#D4830A]">
              {lang === 'zh' ? '01 · 选择对外承诺口径' : '01 · MESSAGING STANCE'}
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
                    className={`w-full rounded-[16px] border p-3.5 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                      isSelected
                        ? 'border-[#12151C] bg-[#12151C] text-white'
                        : 'border-[#E6EDF6] bg-white text-[#12151C] hover:border-[#C8D8EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">
                        {t(opt.label, lang)}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          isSelected ? 'font-semibold text-[#F0A52B]' : 'text-[#7D889B]'
                        }`}
                      >
                        {t(opt.shortTag, lang)}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-[11px] leading-snug ${
                        isSelected ? 'text-slate-300' : 'text-[#525D70]'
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
          <div className="border-t border-[#E6EDF6] pt-4">
            <div className="flex items-baseline justify-between gap-2">
              <label
                htmlFor="agent-reliability-slider"
                className="font-mono text-[11px] font-bold text-[#D4830A]"
              >
                {lang === 'zh'
                  ? '02 · 当前模型首跑真实稳定度'
                  : '02 · MODEL FIRST-RUN RELIABILITY'}
              </label>
              <span className="font-mono text-sm font-bold text-[#1449B8] tabular-nums">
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
              className="gallery-range mt-3 w-full"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-[#7D889B] tabular-nums">
              <span>{lang === 'zh' ? '40% 早期 Demo' : '40% Early Demo'}</span>
              <span>{lang === 'zh' ? '68% 首版常态' : '68% v1 Baseline'}</span>
              <span>{lang === 'zh' ? '95% 理想稳态' : '95% Ideal'}</span>
            </div>
          </div>

          {/* 03. UX Guardrail Toggles */}
          <div className="border-t border-[#E6EDF6] pt-4">
            <p className="font-mono text-[11px] font-bold text-[#D4830A]">
              {lang === 'zh' ? '03 · 首用产品兜底机制' : '03 · FIRST-RUN UX GUARDRAILS'}
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                aria-pressed={hasApprovalGate}
                onClick={() => setHasApprovalGate((prev) => !prev)}
                className={`flex min-h-10 items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  hasApprovalGate
                    ? 'border-[#1449B8]/35 bg-[#EDF3FC] text-[#12151C]'
                    : 'border-[#E6EDF6] bg-white text-[#7D889B] hover:border-[#C8D8EE]'
                }`}
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#1449B8]" aria-hidden="true" />
                  <span>
                    {lang === 'zh' ? '关键动作前人工确认闸门' : 'Human Approval Gate'}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-bold text-[#1449B8] shrink-0">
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
                className={`flex min-h-10 items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  hasSourceCitations
                    ? 'border-[#1449B8]/35 bg-[#EDF3FC] text-[#12151C]'
                    : 'border-[#E6EDF6] bg-white text-[#7D889B] hover:border-[#C8D8EE]'
                }`}
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#1449B8]" aria-hidden="true" />
                  <span>
                    {lang === 'zh' ? '结果附原文溯源 + 一键回退' : 'Source Links + 1-Tap Undo'}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-bold text-[#1449B8] shrink-0">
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
          className="flex flex-col justify-between gap-5 rounded-[20px] border border-[#E6EDF6] bg-white p-5 lg:col-span-7"
        >
          {/* Dynamic Verdict Banner */}
          <div className={`rounded-[16px] border p-4 transition-colors ${verdictConfig.borderClass}`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={`inline-flex items-center gap-2 text-xs font-bold ${verdictConfig.textClass}`}>
                <VerdictIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{verdictConfig.badge}</span>
              </div>
              <div className="flex items-baseline gap-1.5 font-mono text-xs tabular-nums">
                <span className="text-[#7D889B]">
                  {lang === 'zh' ? '预期落差' : 'Expectation Gap'}
                </span>
                <span className={`font-bold ${verdictConfig.textClass}`}>
                  {formattedGap}
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs leading-[1.7] text-[#12151C]">
              {verdictConfig.diagnosis}
            </p>
          </div>

          {/* 3 Live Outcome Gauges */}
          <div className="space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="text-[#525D70]">
                  {lang === 'zh'
                    ? '落地页点击吸引力（初期流量钩子）'
                    : 'Landing-Page Click Appeal (Initial Hook)'}
                </span>
                <span className="font-mono font-bold text-[#12151C] tabular-nums">
                  {sim.clickAppeal}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF3FC]">
                <div
                  className="h-full bg-[#7D889B] transition-all duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ width: `${sim.clickAppeal}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-[#12151C]">
                  {lang === 'zh'
                    ? '新用户首次预期满意度（首用信任兑现）'
                    : 'First-Run Expectation Satisfaction'}
                </span>
                <span className={`font-mono text-sm font-bold tabular-nums ${verdictConfig.textClass}`}>
                  {sim.firstRunSatisfaction}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF3FC]">
                <div
                  className={`h-full transition-all duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] ${verdictConfig.barClass}`}
                  style={{ width: `${sim.firstRunSatisfaction}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-[#1449B8]">
                  {lang === 'zh'
                    ? '7 日持续委派留存预期（愿交出下一次任务）'
                    : 'Projected Day-7 Delegation Retention'}
                </span>
                <span className="font-mono text-sm font-bold text-[#1449B8] tabular-nums">
                  {sim.day7Retention}%
                </span>
              </div>
              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EDF3FC]">
                <div
                  className="h-full bg-[#1449B8] transition-all duration-240 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ width: `${sim.day7Retention}%` }}
                />
              </div>
            </div>
          </div>

          {/* Live Copy Comparison */}
          <div className="grid grid-cols-1 gap-3 border-t border-[#E6EDF6] pt-4 sm:grid-cols-2">
            <div className="rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] p-4">
              <p
                className={`text-[11px] font-bold ${
                  promiseStance === 'overpromise'
                    ? 'text-rose-600'
                    : promiseStance === 'vague'
                      ? 'text-[#D4830A]'
                      : 'text-[#1449B8]'
                }`}
              >
                {lang === 'zh'
                  ? `当前所选口径 · ${t(STANCE_OPTIONS.find((o) => o.id === promiseStance)!.label, lang)}`
                  : `Active Claim · ${t(STANCE_OPTIONS.find((o) => o.id === promiseStance)!.label, lang)}`}
              </p>
              <p className="mt-1.5 text-xs leading-[1.7] text-[#525D70]">
                {activeClaimCopy}
              </p>
            </div>

            <div className="rounded-[16px] border border-[#C8D8EE] bg-[#EDF3FC] p-4">
              <p className="text-[11px] font-bold text-[#1449B8]">
                {lang === 'zh'
                  ? '建议上线口径 · 守住信任底线'
                  : 'Recommended Launch Copy · Trust-Safe'}
              </p>
              <p className="mt-1.5 text-xs font-medium leading-[1.7] text-[#12151C]">
                {recommendedRestrainedCopy}
              </p>
            </div>
          </div>

          <p className="text-[11px] leading-[1.6] text-[#7D889B]">
            {lang === 'zh'
              ? '以上百分比为示意值，仅用于说明判断逻辑，非真实调研或投放结果。'
              : 'Percentages above are illustrative values demonstrating decision logic, not empirical survey or campaign results.'}
          </p>
        </div>
      </div>

      {/* Bottom 3-Lens Deep Dive */}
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
              className={`min-h-8 rounded-full border px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                agentLens === lens.id
                  ? 'border-[#12151C] bg-[#12151C] text-white'
                  : 'border-[#DCE6F5] bg-[#F7FAFF] text-[#525D70] hover:border-[#1449B8] hover:text-[#1449B8]'
              }`}
            >
              {lens.label}
            </button>
          ))}
        </div>

        {agentLens === 'boundary' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
              <p className="text-xs font-bold text-[#7D889B]">
                {lang === 'zh' ? '能演示（Demo 理想环境）' : 'Can Demo (Ideal Conditions)'}
              </p>
              <p className="mt-2 text-sm leading-[1.74] text-[#525D70]">
                {dynamicCanDemo}
              </p>
            </div>
            <div className="rounded-[18px] border border-[#C8D8EE] bg-[#EDF3FC] p-5">
              <p className="text-xs font-bold text-[#1449B8]">
                {lang === 'zh' ? '能承诺（对外可稳定兑现）' : 'Can Promise (Reliable Public Claim)'}
              </p>
              <p className="mt-2 text-sm font-medium leading-[1.74] text-[#12151C]">
                {dynamicCanPromise}
              </p>
            </div>
          </div>
        )}

        {agentLens === 'failure' && (
          <div className="rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
            <p className="text-xs font-bold text-[#12151C]">
              {lang === 'zh'
                ? '当前任务最容易触发“首用翻车”的高发断点'
                : 'Highest-Risk First-Run Failure Modes for This Task'}
            </p>
            <ul className="mt-3 space-y-2.5 text-xs leading-[1.72] text-[#525D70]">
              {dynamicFailures.map((line, i) => (
                <li key={line} className="flex gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#D4830A] tabular-nums">
                    0{i + 1}.
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {agentLens === 'activation' && (
          <div className="rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-5">
            <p className="text-xs font-bold text-[#12151C]">
              {lang === 'zh'
                ? '围绕「新用户首次使用成功率」的落地页与产品配合建议'
                : 'Landing Page & Onboarding Checklist for First-Task Success'}
            </p>
            <ol className="mt-3 space-y-2.5 text-xs leading-[1.72] text-[#525D70]">
              {dynamicChecklist.map((step, i) => (
                <li key={step} className="flex gap-2.5">
                  <span className="font-mono text-[11px] font-bold text-[#1449B8] tabular-nums">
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
          zh: '面向海螺 AI / MiniMax Agent 等大模型产品每次发版，提前与产研对齐当前稳定度、高风险动作与兜底节点，把「能演示」和「能承诺」拆清，直接保护首用口碑与 7 日留存。',
          en: 'For every Hailuo AI or MiniMax Agent release, aligning real reliability, risk points, and UX gates before shipping keeps claims honest and directly protects Day-7 retention.',
        }}
      />
    </div>
  );
}
