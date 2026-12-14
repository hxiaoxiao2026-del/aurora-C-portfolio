import type { BiText } from '../types/portfolio';

export interface ContentBlueprintNode {
  step: string;
  label: BiText;
  hardwareValue: BiText;
  aiValue: BiText;
}

export interface TranslationCase {
  id: string;
  num: string;
  tag: BiText;
  isAiNative?: boolean;
  product: BiText;
  rawSpec: BiText;
  humanPromise: BiText;
  resultBadge: BiText;
  resultDetail: BiText;
  compressionNote: BiText;
}

export interface ResearchDecisionRow {
  id: string;
  num: string;
  finding: BiText;
  rejected: BiText;
  pivotedTo: BiText;
  outcome: BiText;
  isProductFeedback?: boolean;
}

export interface PlatformRewriteTab {
  id: 'douyin' | 'xiaohongshu' | 'tiktok';
  platform: BiText;
  format: BiText;
  durationOrForm: BiText;
  hookRule: BiText;
  openingScript: BiText;
  bodyStructure: BiText;
  subtitleAndCta: BiText;
  northStarMetrics: BiText;
  provenAnchor: BiText;
}

export interface AudienceTranslationItem {
  id: string;
  audience: BiText;
  coreQuestion: BiText;
  beforeSpec: BiText;
  afterCopy: BiText;
}

export interface AiFailureCase {
  id: string;
  num: string;
  tool: BiText;
  scenario: BiText;
  promptIntent: BiText;
  failureMode: BiText;
  iterationFix: BiText;
  boundaryCopy: BiText;
}

export interface SprintWeekPlan {
  id: string;
  weekLabel: string;
  title: BiText;
  focus: BiText;
  actions: BiText[];
  metrics: BiText;
  deliverables: BiText[];
  provenAnchor: BiText;
}

export interface HardwareToAiRow {
  hardwarePhrase: BiText;
  aiPhrase: BiText;
  rationale: BiText;
}

/** Q1: Replicable Content Growth Architecture (Concise, 1-line per node) */
export const CONTENT_BLUEPRINT_NODES: ContentBlueprintNode[] = [
  {
    step: '01',
    label: { zh: '核心能力', en: 'Capability' },
    hardwareValue: { zh: '4K 夜视影像（IMX678 + STARVIS 2）', en: '4K Night Vision (IMX678)' },
    aiValue: { zh: '多模态 / 视频一致性与物理仿真', en: 'Multimodal Consistency & Physics' },
  },
  {
    step: '02',
    label: { zh: '内容载体', en: 'Vehicle' },
    hardwareValue: { zh: '6,000km 实测专题 + 13 组无修原片', en: '6,000km Road Test + 13 Raw Stills' },
    aiValue: { zh: '高频痛点 / 反常识一键模板卡', en: '1-Click Viral Scene Template Cards' },
  },
  {
    step: '03',
    label: { zh: '分发矩阵', en: 'Distribution' },
    hardwareValue: { zh: '垂媒 + 摄影师共创 + 官号 BGC 审核', en: 'Tech Media + Creators + Official BGC' },
    aiValue: { zh: '抖音/TikTok 二创 + 小红书避坑教程', en: 'Douyin/TikTok Remix + XHS Guides' },
  },
  {
    step: '04',
    label: { zh: '验收结果', en: 'Outcome' },
    hardwareValue: { zh: '影像联合营销 6,000 万+ PV · 首期 4K 销量第一', en: '60M+ Imaging Campaign PV · #1 4K Launch Sales' },
    aiValue: { zh: '二创数 + 首次试用转化 + Pro 订阅', en: 'Remixes + First-Try + Pro Upgrades' },
  },
];

/** Q2: Before / After Value Translation Studio (Punchy & Scannable) */
export const TRANSLATION_CASES: TranslationCase[] = [
  {
    id: 'ai-multimodal',
    num: '01',
    tag: { zh: 'AI 多模态迁移', en: 'AI Transfer' },
    isAiNative: true,
    product: { zh: '多模态视频生成大模型', en: 'Multimodal Video Model' },
    rawSpec: {
      zh: '原生多模态架构，1M 长上下文，运镜与物理一致性 SOTA。',
      en: 'Native multimodal architecture, 1M context, SOTA temporal consistency.',
    },
    humanPromise: {
      zh: '「你脑子里那个画面，打一句话，30 秒后能发给朋友。」',
      en: '"Type the scene in your head—30 seconds later, send it to a friend."',
    },
    resultBadge: { zh: '技术自嗨 → 3 秒看懂收益', en: 'Spec Jargon → 3-Sec Payoff' },
    resultDetail: {
      zh: '首屏直给可感知结果，附 1 条真实失败边界，降低首次试用门槛。',
      en: 'Leads with tangible output + 1 honest guardrail to cut first-try hesitation.',
    },
    compressionNote: {
      zh: '卖点提炼不是修辞，而是把架构参数压缩成可验证收益。',
      en: 'Compress specs into an immediate, verifiable user payoff.',
    },
  },
  {
    id: 'a810-night',
    num: '02',
    tag: { zh: 'A810 夜视', en: 'A810 Night' },
    product: { zh: '70mai A810 / A810 Pro 旗舰', en: '70mai A810 / A810 Pro' },
    rawSpec: {
      zh: 'Sony IMX678 传感器 + STARVIS 2 星光夜视 + 4K HDR。',
      en: 'Sony IMX678 sensor + STARVIS 2 + 4K 60fps HDR.',
    },
    humanPromise: {
      zh: '「夜间也能拍清车牌」——配 13 组无修原片交叉验证。',
      en: '"Read license plates clearly at night"—backed by 13 unedited frames.',
    },
    resultBadge: { zh: '京东 5.03%（+269.85%）· 天猫 +115.63%', en: 'JD +269.85% · Tmall +115.63%' },
    resultDetail: {
      zh: '去参数化改版首月，双平台转化倍增、天猫跳出率降 18.20%。',
      en: 'Month-1 rewrite doubled CVR on both channels and cut Tmall bounce 18.20%.',
    },
    compressionNote: {
      zh: '参数只留 1 次作背书，紧跟车主 3 秒能验证的场景承诺。',
      en: 'Show specs once for trust, then anchor on 3-second visual proof.',
    },
  },
  {
    id: 'doorbell-pro',
    num: '03',
    tag: { zh: '门铃 Pro 分层', en: 'Pro Tiering' },
    product: { zh: '小米智能门铃 4 / 4 Pro', en: 'Xiaomi Doorbell 4 / 4 Pro' },
    rawSpec: {
      zh: '2K 广角 vs 双摄 180° 视场 + 大电池 + 本地扩展。',
      en: '2K wide lens vs. Dual 180° cameras + upgraded battery.',
    },
    humanPromise: {
      zh: '「5 秒看懂为什么要加钱买 Pro」——单摄看人，双摄连地上快递都看清。',
      en: '"Why Pro is worth it in 5 seconds"—standard sees guests; Pro sees packages too.',
    },
    resultBadge: { zh: '双 SKU 众筹双双登顶品类第一', en: 'Both SKUs Hit #1 Crowdfunding' },
    resultDetail: {
      zh: '1.3× 预算提前 1 个月交付，同构 AI「免费版 vs Pro 订阅分层」。',
      en: 'Directly mirrors AI Free vs. Pro subscription upgrade clarity.',
    },
    compressionNote: {
      zh: '好的分层不是功能勾选表，而是 5 秒对号入座。',
      en: 'Replace feature tables with instant buyer self-selection.',
    },
  },
  {
    id: 'pet-feeder',
    num: '04',
    tag: { zh: '喂食器 & A400', en: 'Feeder & A400' },
    product: { zh: '米家喂食器 2 可视版 & A400 Pro', en: 'Mijia Feeder 2 & A400 Pro' },
    rawSpec: {
      zh: '侧装广角摄像头模组 + 进食识别；紧凑 4K 方盒结构。',
      en: 'Side-mounted wide camera + feeding detection; compact 4K body.',
    },
    humanPromise: {
      zh: '「俯拍碗底 0 死角，一眼看清吃了几口」；「4K 魔方，昼夜出彩」。',
      en: '"Zero bowl blind spots—see every bite"; "4K Cube, sharp day & night."',
    },
    resultBadge: { zh: '拉开 ¥149 竞品区隔 · A400 京东 +106.69%', en: 'Beat ¥149 Rival · JD +106.69%' },
    resultDetail: {
      zh: '可视化对比图替代角度参数，A400 Pro 京东首月转化达 6.49%。',
      en: 'Visual comparison replaced angle numbers; A400 Pro hit 6.49% JD CVR.',
    },
    compressionNote: {
      zh: '能用一张对比图讲清的差异，绝不让用户算参数。',
      en: 'Show one clear visual frame instead of asking users to parse specs.',
    },
  },
];

/** Q3: Research -> Changed Product & GTM Decisions (Crisp 1-line cells) */
export const RESEARCH_DECISIONS: ResearchDecisionRow[] = [
  {
    id: 'upgrade-cohort',
    num: '01',
    finding: { zh: '访谈发现 65% 升级意向来自 A800 老客，痛点是夜视清晰度。', en: '65% of upgrade intent came from A800 owners wanting night clarity.' },
    rejected: { zh: '否掉「全能 AI」红海定位', en: 'Killed "All-in-One AI" positioning' },
    pivotedTo: { zh: '押注「夜视 4K 影像确定性」', en: 'Pivoted to "4K Night-Vision Certainty"' },
    outcome: { zh: '上市首期 4K 销量第一', en: '#1 4K launch sales' },
  },
  {
    id: 'competitor-slot',
    num: '02',
    finding: { zh: '竞品标签已被占满：盯盯拍=互联 / 海康=安防 / 360=AI 辅助。', en: 'Rivals owned Connectivity, Security, and AI Assist slots.' },
    rejected: { zh: '否掉跟风堆砌同质化功能词', en: 'Killed feature-me-too copy' },
    pivotedTo: { zh: '错位抢占「4K 影像旗舰」空位', en: 'Claimed "4K Imaging Flagship" slot' },
    outcome: { zh: '影像联合营销 6,000 万+ PV · 稳住高客单溢价', en: '60M+ Imaging Campaign PV · flagship pricing power' },
  },
  {
    id: 'pcworld-claim-fix',
    num: '03',
    finding: { zh: 'PCWorld 海外实测指出前后双录分辨率落差。', en: 'PCWorld lab review flagged front vs. rear resolution gap.' },
    rejected: { zh: '否掉含混「4K 超清双录」宣称', en: 'Killed vague "4K Dual" claim' },
    pivotedTo: { zh: '回改产品宣称：明标「前真 4K + 后 1080P」', en: 'Revised product spec: "True 4K Front + 1080P Rear"' },
    outcome: { zh: '前置消除预期差，降低差评退货', en: 'Cut expectation-gap returns' },
    isProductFeedback: true,
  },
  {
    id: 'friction-faq',
    num: '04',
    finding: { zh: '识别 4 处折损断点：原片外链无人点 + 高频客诉未前置。', en: '4 drop-offs: off-page footage links & late FAQ answers.' },
    rejected: { zh: '否掉外链评测与被动售后补救', en: 'Killed off-page links & reactive support' },
    pivotedTo: { zh: '首屏嵌入式对比 + 客诉前置写进 FAQ 与详情页', en: 'Inline visual contrast + pre-sale FAQ guardrails' },
    outcome: { zh: '天猫跳出率 -18.20%，售前成本降', en: 'Tmall bounce -18.20%' },
    isProductFeedback: true,
  },
];

/** Q4: One Asset -> Three Platform-Native Rewrites (Concise & High-Signal) */
export const PLATFORM_REWRITES: PlatformRewriteTab[] = [
  {
    id: 'douyin',
    platform: { zh: '抖音 · 12s 兴趣转化', en: 'Douyin · 12s Conversion' },
    format: { zh: '痛点反差钩子 + 实录', en: 'Pain Hook + Uncut Demo' },
    durationOrForm: { zh: '12s 竖屏', en: '12s Video' },
    hookRule: {
      zh: '0–2 秒直给结果反差，绝不讲模型参数',
      en: '0–2s visual contrast—zero model jargon',
    },
    openingScript: {
      zh: '左屏熬夜改 6 版分镜 vs 右屏一句话 30 秒出片：“别通宵抠分镜了，一句话直接出能交稿的视频。”',
      en: 'Split screen: 6 late-night edits vs. 1 prompt → 30s clip: "Type one line and ship."',
    },
    bodyStructure: {
      zh: '3–8s 一镜到底录屏生成过程（建立可复现信任）→ 9–10s 快切 2 个变体。',
      en: '3–8s uncut generation capture → 9–10s 2 quick variations.',
    },
    subtitleAndCta: {
      zh: '中下区大字字幕 · CTA：“同款 Prompt 评论区置顶，左下角直接试”。',
      en: 'Bold safe-zone captions · CTA: "Pinned prompt in comments—try now."',
    },
    northStarMetrics: {
      zh: '3s 完播 → 评论领 Prompt → 首次试用',
      en: '3s Hold → Prompt Saves → First-Try',
    },
    provenAnchor: {
      zh: '实绩：抖音 M310X-3K 兴趣卖点三步重排 + 达人矩阵。',
      en: 'Anchor: Douyin M310X-3K impulse reordering + creator matrix.',
    },
  },
  {
    id: 'xiaohongshu',
    platform: { zh: '小红书 · 6 图避坑教程', en: 'Xiaohongshu · 6-Slide Guide' },
    format: { zh: '前/后对比 + 可抄作业', en: 'Before/After + Copyable Prompt' },
    durationOrForm: { zh: '6 图收藏流', en: '6 Slides' },
    hookRule: {
      zh: '首图 1 秒看懂「前/后对比 + 低门槛收益」',
      en: 'Cover lands instant Before/After + clear payoff',
    },
    openingScript: {
      zh: '首图：“亲测！AI 30 分钟做完 1 支产品片（附 3 条保姆 Prompt + 2 个避坑点）”。',
      en: 'Cover: "Tested: 1 Product Demo in 30 Mins (3 Copyable Prompts + 2 Pitfalls)."',
    },
    bodyStructure: {
      zh: '图 2–4 拆输入与成片帧；图 5 主动晒 1 张「翻车样本」并给避坑约束词。',
      en: 'Slides 2–4 prompt recipe; Slide 5 shows 1 real failure + fix keywords.',
    },
    subtitleAndCta: {
      zh: '正文附完整 Prompt · 互动：“哪类镜头容易崩？评论区留场景我帮你调”。',
      en: 'Full prompt in caption · CTA: "Drop a shot that breaks—I will tune it."',
    },
    northStarMetrics: {
      zh: '收藏率（核心）→ 评论二创晒图 → 搜索回流',
      en: 'Save Rate → User Remixes → Search Pull',
    },
    provenAnchor: {
      zh: '实绩：小红书 4K 场景种草专题 + 官号 BGC 审核。',
      en: 'Anchor: XHS 4K visual specials + official BGC quality QA.',
    },
  },
  {
    id: 'tiktok',
    platform: { zh: 'TikTok / Shorts · 9–15s 二创', en: 'TikTok / Shorts · 9–15s Remix' },
    format: { zh: '无语言障碍视觉奇观', en: 'Visual Spectacle + Fill-in Prompt' },
    durationOrForm: { zh: '9–15s 海外', en: '9–15s Global' },
    hookRule: {
      zh: '前 1.5 秒直出反常识动态奇观，跳过任何片头',
      en: 'First 1.5s opens straight on peak-motion spectacle',
    },
    openingScript: {
      zh: '0–1.5s Peak-motion shot + 字幕："1 sentence. Zero CGI team. Watch the splash."',
      en: '0–1.5s Peak-motion shot: "1 sentence. Zero CGI team. Watch the splash."',
    },
    bodyStructure: {
      zh: '2–9s 踩鼓点连切 3 个“同公式换主语”趣味变体，激发海外 Remix 冲动。',
      en: '2–9s beat-synced swap of 3 subjects using one prompt frame.',
    },
    subtitleAndCta: {
      zh: '≤6 词英文短字幕 + 结尾填空框："[Your Subject] + [Action] — Remix yours"。',
      en: '≤6-word captions + fill-in card: "[Your Subject] + [Action] — Remix yours."',
    },
    northStarMetrics: {
      zh: '3s 留存 → 模板二创数（Remix）→ 自然增长',
      en: '3s Hold → Remix Count → Organic Growth',
    },
    provenAnchor: {
      zh: '实绩：英文工作语言 + 东南亚/欧洲双语传播与海外媒体对接。',
      en: 'Anchor: Working English + SEA/EU bilingual GTM & PCWorld alignment.',
    },
  },
];

export const AUDIENCE_TRANSLATIONS: AudienceTranslationItem[] = [
  {
    id: 'creator',
    audience: { zh: '创作者 · 要「哇」与可复刻', en: 'Creators · "Wow" + Remixable' },
    coreQuestion: { zh: '能做出爆款吗？', en: 'Can I ship viral clips?' },
    beforeSpec: { zh: '时间一致性指标 +24%', en: '+24% temporal consistency' },
    afterCopy: { zh: '「连贯运镜不穿帮，1 句词出电影转场」', en: '"Zero-flicker camera sweeps in 1 cue"' },
  },
  {
    id: 'developer',
    audience: { zh: '开发者 · 要「能接、跑得稳」', en: 'Developers · "Shippable & Stable"' },
    coreQuestion: { zh: 'API 稳不稳？', en: 'Is latency & JSON stable?' },
    beforeSpec: { zh: '综合推理与代码能力领先', en: 'Leading reasoning & coding' },
    afterCopy: { zh: '「10 分钟跑通：附 JSON 稳定率与延迟区间」', en: '"Ship in 10m: real p95 latency & fallbacks"' },
  },
  {
    id: 'enterprise',
    audience: { zh: '企业客户 · 要「算得过账」', en: 'Enterprise · "Clear ROI"' },
    coreQuestion: { zh: '省多少钱和时间？', en: 'What is the cost saved?' },
    beforeSpec: { zh: '全模态企业级 AIGC 方案', en: 'Full-modal enterprise AIGC' },
    afterCopy: { zh: '「测片成本 ¥8,000 → ¥120，周测 2 → 20 条」', en: '"Ad test cost ¥8,000 → ¥120; 10× velocity"' },
  },
];

/** Q5: AI Failure Cases Audit (Crisp, punchy 3-line structure) */
export const AI_FAILURE_CASES: AiFailureCase[] = [
  {
    id: 'video-physics',
    num: '01',
    tool: { zh: '海螺 / 即梦 · 图生视频', en: 'Hailuo / Jimeng · I2V' },
    scenario: { zh: '高速水花 + 玻璃产品特写', en: 'Liquid Splash + Glass Macro' },
    promptIntent: { zh: '单张静物图生成 5s 商业水花环绕镜头。', en: 'Generate 5s commercial splash from 1 product photo.' },
    failureMode: {
      zh: '第 2.5s 起产品 Logo 字母融化变形、水珠穿透玻璃（抽卡 4 次崩 3 次）。',
      en: 'Brand lettering warped at 2.5s; droplets clipped glass (3/4 failed).',
    },
    iterationFix: {
      zh: '拆分镜头：AI 仅跑无文字光影氛围段，Logo 帧交静帧合成，可用率 25% → 85%+。',
      en: 'Lock AI to text-free motion plates + static logo composite (yield 25% → 85%+).',
    },
    boundaryCopy: {
      zh: '落地页边界：「适合动态氛围预演；精密 Logo 建议『AI 底 + 静帧合成』」。',
      en: 'Guardrail: "Ideal for mood pre-vis; composite static layers for fine brand text."',
    },
  },
  {
    id: 'multi-subject-drift',
    num: '02',
    tool: { zh: '视频模型 · 连续剧情', en: 'Video Model · Multi-Shot' },
    scenario: { zh: '双人递物 + 表情反转拉远', en: '2-Person Handoff + Pullback' },
    promptIntent: { zh: '单条 15s 提示词完成递物、表情变化与拉远。', en: 'Combine handoff, reaction & pullback in one prompt.' },
    failureMode: {
      zh: '多动作叠加引发手指异常、物体交接消失、人脸拉远漂移。',
      en: 'Stacked actions caused extra fingers, vanishing props & face drift.',
    },
    iterationFix: {
      zh: '「单镜单动作」：拆 3 个 3s 短镜配固定角色参考图，剪辑即达商用标准。',
      en: 'Enforced "1 Shot = 1 Action": three 3s clips with locked character refs.',
    },
    boundaryCopy: {
      zh: '首用引导：「一次只让镜头做 1 个动作，3 个短镜远稳于 1 条复杂长指令」。',
      en: 'UX Tip: "One action per clip—three 3s shots beat one overloaded prompt."',
    },
  },
  {
    id: 'agent-overreach',
    num: '03',
    tool: { zh: 'Claude / Codex · Agent 工作流', en: 'Claude / Codex · Agent' },
    scenario: { zh: '跨文档汇总 + 自动发邮件', en: 'PDF Audit + Auto Email' },
    promptIntent: { zh: '自动读取多份 PDF 财报并起草对外渠道沟通稿。', en: 'Summarize multi-page PDFs and auto-draft partner emails.' },
    failureMode: {
      zh: '跨页表格触发数字串行幻觉，若自动发送将引发商业信任事故。',
      en: 'Multi-page tables caused numeric drift—auto-sending creates liability.',
    },
    iterationFix: {
      zh: '强制页码引用 + 发送前人工确认闸门，并做成上方可玩《承诺边界校验器》。',
      en: 'Added source-page citations + Approval Gate (built into the simulator above).',
    },
    boundaryCopy: {
      zh: '核心主张：「草稿整理交给 Agent 全速跑；对外发送留给你 1 秒终审」。',
      en: 'Claim: "Agent drafts at full speed; you keep a 1-second approval gate."',
    },
  },
];

/** Q6: 30-Day LLM Content & Organic Growth Plan (Tight & Actionable) */
export const THIRTY_DAY_PLAN: SprintWeekPlan[] = [
  {
    id: 'week-0',
    weekLabel: 'WEEK 0',
    title: { zh: '能力摸底与边界对齐', en: 'Capability & Boundary Alignment' },
    focus: {
      zh: '不画年度大饼：先与产研对齐真实能力上限、短板清单与未来两个发版窗口。',
      en: 'Align directly with product & R&D on strengths, failure modes & next 2 releases.',
    },
    actions: [
      { zh: '亲自实测跑出 10+ 成功与失败样本，拒绝二手转述参数。', en: 'Log 10+ firsthand success & failure cases vs. rivals.' },
      { zh: '拉齐产研、客服与社区吐槽，定稿全团队共用《能力—承诺对照表》。', en: 'Align R&D & support on one shared Capability-vs-Promise matrix.' },
      { zh: '同步盘点创作者与开发者两类高频任务（海螺成片 / MiniMax Agent / M 系列 API），排定首月二创母题。', en: 'Map creator & developer workflows (Hailuo, MiniMax Agent, M-series API) to prioritize Month-1 remix themes.' },
    ],
    metrics: { zh: '产研口径 100% 一致 · 锁定 3 个最高胜率场景', en: '100% Claim Alignment · 3 Top Launch Scenarios' },
    deliverables: [
      { zh: '《模型能力—承诺边界对照表》', en: 'Capability-to-Promise Boundary Matrix' },
      { zh: '下两版《受众与场景优先级清单》', en: 'Next-2-Release Scenario Priority Backlog' },
    ],
    provenAnchor: { zh: '锚点：A810 老客访谈定焦（65%）+ PCWorld 实测回改宣称。', en: 'Anchor: A810 interview pivot + PCWorld claim correction.' },
  },
  {
    id: 'week-1-2',
    weekLabel: 'WEEK 1–2',
    title: { zh: '10 条素材矩阵快测', en: '10-Asset Matrix Testing' },
    focus: {
      zh: '按「能力演示 3 / 反常识模板 3 / 情感 UGC 2 / 热点 2」分三平台小步测水。',
      en: 'Ship 10 rapid test assets across 4 archetypes tailored to Douyin, XHS & TikTok.',
    },
    actions: [
      { zh: '用「痛点 → 实录 → 失败兜底 → 试用」四段脚本，守住首用体验不崩。', en: 'Run 4-beat scripts (Pain → Uncut Demo → Guardrail → Try CTA).' },
      { zh: '每 72 小时复盘淘汰低留存钩子，保留高二创潜质母题。', en: 'Prune weak hooks every 72h; isolate high-remix themes.' },
    ],
    metrics: { zh: '3s 留存 + 完播 + 二创数（不追无转化虚高播放）', en: '3s Hold + Completion + Remix Count (no vanity views)' },
    deliverables: [
      { zh: '10 条平台原生实测素材 + Prompt 包', en: '10 Platform-Native Test Assets + Prompts' },
      { zh: 'Day-14《分平台钩子与二创归因复盘》', en: 'Day-14 Hook & Remix Attribution Audit' },
    ],
    provenAnchor: { zh: '锚点：A810/A400 分平台转化归因（京东 +269.85% / 诚实拆解天猫 -31.25%）。', en: 'Anchor: A810/A400 channel-split attribution & rewrites.' },
  },
  {
    id: 'week-3',
    weekLabel: 'WEEK 3',
    title: { zh: '模板卡放大自然二创', en: 'Scale Remixable Templates' },
    focus: {
      zh: '锁定 2 条起量母题各延展 3 个变体，沉淀低门槛「模板卡」撬动自然裂变。',
      en: 'Pick top 2 winners, spin 3 variants each, and package 1-click Template Cards.',
    },
    actions: [
      { zh: '联动垂类创作者同模板接力，把“看热闹”变成“换个词就能玩”。', en: 'Seed creator template relays so viewers become remixers.' },
      { zh: '用 Vibe Coding 搭建 1 个轻量化体验微落地页，提升首次试用成功率。', en: 'Ship a lightweight vibe-coded landing page to lift first-try activation.' },
    ],
    metrics: { zh: '模板二创倍数 · 落地页首次试用率 · Pro 升级点击', en: 'Remix Multiplier · First-Try Rate · Pro Upgrade CTR' },
    deliverables: [
      { zh: '2 套爆款《场景模板卡》× 6 条变体', en: '2 Validated Scene Template Cards × 6 Clips' },
      { zh: '1 个在线承接微落地页（Vibe Coding）', en: '1 Live Conversion Micro-Site (Vibe-Coded)' },
    ],
    provenAnchor: { zh: '锚点：MaiX IP 0→1（19.6 万自然声量）+ A810 影像联合营销 6,000 万+ PV 结构。', en: 'Anchor: MaiX IP 0→1 (196K buzz) + A810 60M+ imaging campaign engine.' },
  },
  {
    id: 'week-4',
    weekLabel: 'WEEK 4',
    title: { zh: '工业化 SOP 与反哺产研', en: 'Industrial SOP & R&D Loop' },
    focus: {
      zh: '把跑通的打法固化为周更产能流水线，并将首月断点汇总反哺下月产研。',
      en: 'Codify winning formats into a weekly SOP and feed Month-1 drop-offs to R&D.',
    },
    actions: [
      { zh: '沉淀《素材工业化 SOP》（Brief 模板 + 生成规范 + 审美验收线）。', en: 'Publish Brief templates, generation guardrails & BGC taste bar.' },
      { zh: '向产研交付《承诺边界清单》与《影响首次留存的 Top 3 优化建议》。', en: 'Deliver Promise Checklist + Top-3 First-Run UX fixes to R&D.' },
    ],
    metrics: { zh: '周更稳产 5–8 条高质素材 · 产研采纳可执行优化项', en: '5–8 High-Bar Weekly Assets · R&D UX Fixes Adopted' },
    deliverables: [
      { zh: '《大模型周更素材工业化 SOP》', en: 'Weekly LLM Content Industrialization SOP' },
      { zh: '《首月归因与反哺产研建议报告》', en: 'Month-1 Attribution & R&D Feedback Brief' },
    ],
    provenAnchor: { zh: '锚点：曾统管 10+ 团队沉淀 1,000+ 物料与 17 支成片，一次过审。', en: 'Anchor: Orchestrated 10+ partners for 1,000+ assets & 17 films.' },
  },
];

/** Hardware Language -> AI Product Language Translation Matrix (6 crisp rows) */
export const HARDWARE_TO_AI_MAP: HardwareToAiRow[] = [
  {
    hardwarePhrase: { zh: '120 天 SOP · 11 款 S 级零延误', en: '120-Day SOP · 11 S-Tier Launches' },
    aiPhrase: { zh: '按 Roadmap 排产的 4 周发版内容节奏', en: '4-Week Release Content Cadence' },
    rationale: { zh: '把重型上市拆成可复用的周更冲刺', en: 'Turns heavy launches into weekly sprints' },
  },
  {
    hardwarePhrase: { zh: '详情页改版 +269.85% / 跳出 -18.2%', en: 'PDP Rewrite +269.85% / Bounce -18.2%' },
    aiPhrase: { zh: '落地页主张 A/B → 首次试用转化验证', en: 'Landing-Page A/B → First-Try Activation' },
    rationale: { zh: '触点不同，缩短理解到行动的数学同构', en: 'Same math: shrink time from clarity to action' },
  },
  {
    hardwarePhrase: { zh: '双 SKU（门铃 4 / 4 Pro）分层', en: 'Dual-SKU Tiering (4 vs. 4 Pro)' },
    aiPhrase: { zh: '免费版 / Pro 订阅 5 秒升级理由', en: 'Free vs. Pro 5-Second Upgrade Clarity' },
    rationale: { zh: '清晰价值阶梯直接决定商业转化', en: 'Clear tier ladders drive paid conversion' },
  },
  {
    hardwarePhrase: { zh: '高频客诉前置 FAQ · PCWorld 回改宣称', en: 'Pre-Sale FAQ · PCWorld Claim Fix' },
    aiPhrase: { zh: '失败兜底边界：主动标明接管节点', en: 'Failure Guardrails: Explicit Human Handoff' },
    rationale: { zh: '大模型留存靠信任边界，而非夸大 Demo', en: 'Retention comes from honesty, not hype' },
  },
  {
    hardwarePhrase: { zh: '10+ 外部团队 · 1,000+ 物料标准库', en: '10+ Partners · 1,000+ Asset Library' },
    aiPhrase: { zh: '素材工业化：Brief + 生成规范 + 验收', en: 'Asset Industrialization: Briefs + QA' },
    rationale: { zh: '解决周更节奏下的产能与审美一致性', en: 'Sustains weekly velocity without losing taste' },
  },
  {
    hardwarePhrase: { zh: '消费 / 渠道 / 生态三端叙事转译', en: 'Consumer / Channel / Ecosystem Alignment' },
    aiPhrase: { zh: '创作者「哇」· 开发者「能接」· 企业「算账」', en: 'Creators ("Wow") · Devs ("API") · B2B ("ROI")' },
    rationale: { zh: '同一底座模型，对不同受众说不同语言', en: 'One model needs tailored narratives per buyer' },
  },
];

/** Concise <150-Word English Executive Summary */
export const ENGLISH_EXECUTIVE_SUMMARY = {
  eyebrow: 'WORKING ENGLISH SUMMARY · 138 WORDS',
  heading: 'Translating Model Capability Boundaries Into Promises Users Dare Verify.',
  body: 'I am Aurora Huang, a Product Marketing & GTM Lead with 8+ years across consumer tech (5.5 years in the Xiaomi Ecosystem leading 11 S-tier launches) and 4A creative agencies (17 commercial films, 30+ pitches). Across flagship launches, I turned dense specs like Sony IMX678 into plain user promises—driving 60M+ campaign PV, +269.85% JD and +115.63% Tmall Month-1 conversion lifts, and pushing real product-claim corrections back to R&D based on user interviews and PCWorld reviews. As a daily power user of Claude, ChatGPT, Gemini, DeepSeek, and AI video tools, I independently ship clickable web prototypes in days via Vibe Coding. I bring bilingual execution, hands-on video craft, and an honest failure-aware approach built for fast weekly LLM release cycles.',
};
