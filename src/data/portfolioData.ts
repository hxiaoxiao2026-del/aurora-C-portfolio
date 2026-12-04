import type {
  AgentScenario,
  ArchiveDirectoryGroup,
  CapabilityPillar,
  CaseStudy,
  ChannelIterationNote,
  ConversionExperiment,
  ConversionSourceSlide,
  ExperienceItem,
  MetricProof,
  OperatingPhase,
  SecondaryWorkItem,
} from '../types/portfolio';
import { assetUrl } from '../utils/pmmCalculators';

const ORIGINAL_SITE_BASE = 'https://hxiaoxiao2026-del.github.io/portfoli_Aurora';

export const ORIGINAL_URLS = {
  home: `${ORIGINAL_SITE_BASE}/`,
  projects: `${ORIGINAL_SITE_BASE}/#projects`,
  productPlanning: `${ORIGINAL_SITE_BASE}/projects/product-planning/`,
  productDetails: `${ORIGINAL_SITE_BASE}/projects/product-details/`,
  brandWebsite: `${ORIGINAL_SITE_BASE}/projects/brand-website/`,
  marketingStrategy: `${ORIGINAL_SITE_BASE}/projects/marketing-strategy/`,
  jointPromotion: `${ORIGINAL_SITE_BASE}/projects/joint-promotion/`,
  ipMarketing: `${ORIGINAL_SITE_BASE}/projects/ip-marketing/`,
  videoTvc: `${ORIGINAL_SITE_BASE}/projects/video-tvc/`,
};

export const CANDIDATE = {
  nameZh: '黄友情',
  nameEn: 'Aurora Huang',
  wordmark: 'Aurora · 黄友情',
  location: { zh: '上海 · 可全职到岗', en: 'Shanghai · Open to Full-Time' },
  targetRole: { zh: '产品营销 · AI 与消费科技', en: 'Product Marketing · AI & Consumer Tech' },
  wechat: '15870621206',
  phone: '15870621206',
  email: '2464686132@qq.com',
  education: {
    school: { zh: '南昌大学（211）', en: 'Nanchang University (Project 211)' },
    degree: { zh: '广告学（传播学类）· 文学学士', en: 'B.A. in Advertising & Communication' },
    period: '2014.09 — 2018.06',
    honors: {
      zh: 'GPA 3.6/4.0（专业前 10%）· 16 项奖学金与荣誉（含国家级 6 项）· 2018 届优秀毕业生',
      en: 'GPA 3.6/4.0 (Top 10%) · 16 Scholarships & Honors (6 National) · Outstanding Graduate 2018',
    },
  },
};

export const UI_COPY = {
  nav: {
    playbook: { zh: '操盘体系', en: 'Playbook' },
    cases: { zh: '精选案例', en: 'Case Studies' },
    vibeLab: { zh: 'Vibe Coding', en: 'Vibe Coding' },
    experience: { zh: '职业履历', en: 'Experience' },
    cta: { zh: '预约面试', en: 'Book Interview' },
  },
  hero: {
    kicker: {
      zh: '致阶跃星辰 · 产品营销（Personal Agent）候选人作品集 · 上海全职',
      en: 'For StepFun · Product Marketing (Personal Agent) Portfolio · Shanghai',
    },
    headline: {
      zh: '让好产品，一看就懂、一试就信',
      en: 'Make great products obvious at first try.',
    },
    lead: {
      zh: '8 年消费科技与 4A 营销实战，5 年小米生态链（70迈）市场策划主管。习惯从用户第一次上手的真实阻力倒推定位与发版节奏——既守得住「能演示 vs 能承诺」的信任边界，也能用 AI 编程天级交付可交互验证原型。',
      en: '8+ years across 4A agencies and 5+ years as Marketing Planning Lead at 70mai (Xiaomi Ecosystem). I work backwards from first-run user friction to craft restrained positioning, align high-stakes launches, and ship live interactive prototypes in days with AI coding.',
    },
    primaryCta: { zh: '看 3 个核心上市案例', en: 'Explore 3 Core Cases' },
    secondaryCta: { zh: '体验 Vibe Coding 原型', en: 'Try Live Prototypes' },
    archiveCta: { zh: '原站完整视觉作品库', en: 'Full Visual Archive' },
    photoCaption: {
      zh: '市场策划主管 · 七十迈（小米生态链）',
      en: 'Marketing Planning Lead · 70mai (Xiaomi Ecosystem)',
    },
    bentoCaptionTitle: {
      zh: '70mai M800 · 整机爆炸结构渲染',
      en: '70mai M800 · Exploded Hardware Render',
    },
    bentoCaptionSub: {
      zh: '把底层技术能力，转译为普通人 3 秒看懂的购买理由',
      en: 'Translating dense technical specs into 3-second buyer clarity',
    },
    quickFacts: [
      { zh: '8 年消费科技 + 4A 全链路', en: '8+ yrs Consumer Tech & 4A' },
      { zh: '上海 · 中英双语工作', en: 'Shanghai · Bilingual CN/EN' },
      { zh: 'Cursor / Claude / Codex / Gemini', en: 'Cursor / Claude / Codex / Gemini' },
    ],
  },
  sections: {
    pillarsHeading: {
      zh: '面向阶跃星辰 Personal Agent 的四步操盘体系',
      en: '4-Phase Product Marketing Playbook for StepFun Personal Agent',
    },
    pillarsSub: {
      zh: '消费级智能硬件与 Personal Agent 本质相通——都要把复杂底层能力，变成普通人敢于首次托付、用完愿意留存并付费的日常确定性。',
      en: 'Consumer hardware and Personal Agents solve the same core problem: turning complex underlying tech into everyday reliability users dare delegate to—and gladly pay for.',
    },
    casesHeading: { zh: '3 个核心上市案例 + 真实转化数据验证', en: '3 Core Launch Cases + Verified Conversion Lift' },
    casesSub: {
      zh: '不止呈现策略与定位，更直面真实上线后的电商详情页转化率、跳出率与分渠道归因结果——验证哪种说法真正有效。',
      en: 'Not just strategy decks—backed by post-launch landing page conversion lift, bounce-rate drops, and honest channel-split diagnostics.',
    },
    vibeHeading: {
      zh: 'Vibe Coding 实作：不等排期，把营销判断做成活原型',
      en: 'Vibe Coding Lab: Shipping Live Prototypes Without Waiting on Sprints',
    },
    vibeSub: {
      zh: '用 Cursor、Claude 与 Codex 独立构建的 5 个交互原型——既有专为阶跃 Personal Agent 写的承诺边界校验器与手势控花多模态实拍，也把 3 个真实硬件难关还原为可实时调参的决策沙盘。',
      en: '5 interactive prototypes built solo with Cursor, Claude, and Codex—spanning a StepFun Personal Agent trust-boundary checker, webcam hand-gesture demo, and 3 real GTM decision sandboxes.',
    },
    archiveHeading: { zh: '更多代表项目与审美底子', en: 'More Selected Work & Creative Craft' },
    archiveSub: {
      zh: '覆盖海内外并发破局、品牌官网从 0 到 1 建设、全年三端策略与 4A 影视脚本，均直连原站高清物料与成片。',
      en: 'Global sync recoveries, 0-to-1 brand websites, annual narratives, and 4A TVC reels—each linked directly to original high-res assets.',
    },
    experienceHeading: { zh: '职业履历与教育背景', en: 'Experience & Education' },
    experienceSub: {
      zh: '5 年小米生态链 S 级新品全链路操盘 + 3 年 4A 创意与三维影视底子，叠加英语工作能力与 AI 编程实作，开箱即用适配 Personal Agent 产品营销。',
      en: '5+ years leading S-tier Xiaomi Ecosystem launches + 3 years in 4A creative & 3D narrative, backed by bilingual fluency and hands-on AI prototyping.',
    },
    contactHeading: { zh: '预约沟通与面试', en: 'Book a Conversation' },
    contactSub: {
      zh: '常驻上海，英语可作工作语言，随时可沟通阶跃星辰产品营销岗位；面试现场可直接演示所有交互原型与完整项目复盘原稿。',
      en: 'Based in Shanghai with working English fluency. Ready to discuss StepFun Personal Agent product marketing—with live prototypes and original launch decks ready for walkthrough.',
    },
  },
};

export const HERO_METRICS: MetricProof[] = [
  {
    value: { zh: '11 款', en: '11 S-Tier' },
    label: { zh: 'S 级智能硬件海内外首发主导', en: 'Domestic & Global Launches Led' },
    context: { zh: '小米 · 米家 · 70迈，多款登顶品类热卖榜第一', en: 'Xiaomi · Mijia · 70mai · multiple #1 category best-sellers' },
  },
  {
    value: { zh: '+270% / +115%', en: '+270% / +115%' },
    label: { zh: '详情页改版首月转化率实测跃升', en: 'Verified Landing-Page CVR Lift' },
    context: { zh: 'A810 Pro 对比 M800 首月：京东 +270%、天猫 +115%、跳失 -18%', en: 'A810 Pro vs. M800 Month-1: JD +270%, Tmall +115%, Bounce -18%' },
  },
  {
    value: { zh: '6,000 万+', en: '60M+ PV' },
    label: { zh: '联合战役曝光与 52 份全链路资产', en: 'Campaign Reach & 52 Launch Plans' },
    context: { zh: 'A810 联宣 6,000 万+ PV · 沉淀 1,000+ 视觉与 16+ 条产品长片', en: 'A810 photo collab 60M+ PV · 1,000+ visuals & 16+ product films' },
  },
  {
    value: { zh: '5 个', en: '5 Live Apps' },
    label: { zh: 'Vibe Coding 独立上线原型', en: 'Solo Vibe-Coded Prototypes' },
    context: { zh: '手势视觉互动页 + 4 套营销决策沙盘，天级上线', en: 'Includes hand-gesture vision demo + 4 live GTM sandboxes' },
  },
];

export const CAPABILITY_PILLARS: CapabilityPillar[] = [
  {
    index: '01.',
    title: { zh: '产品定位与克制表达', en: 'Product Positioning & Restraint' },
    subtitle: { zh: '用户洞察 · 价值提炼 · 承诺边界', en: 'Research · Value Prop · Trust Boundary' },
    summary: {
      zh: '基于用户调研、真实反馈与产品能力边界提炼一句普通人听得懂的核心主张；主动剔除过度包装，识别演示效果与真实交付之间的断层。',
      en: 'Distill research and real product capability into one plain-language value proposition—calling out where impressive demos diverge from reliable user promises.',
    },
    evidence: {
      zh: '代表案例：70mai A810 用户调研拆解与 4 项跨模块实证复盘。',
      en: 'Featured in: 70mai A810 positioning & 4-point cross-module audit.',
    },
  },
  {
    index: '02.',
    title: { zh: 'S 级新品首发与多版本叙事', en: 'Major Launches & Multi-SKU GTM' },
    subtitle: { zh: '上市故事线 · 竞品区隔 · 跨团队对齐', en: 'Storyline · Competitive Framing · Alignment' },
    summary: {
      zh: '完整负责首发故事线、演示脚本、竞品错位策略与 FAQ，拉齐产品、研发、设计、渠道与平台方对外口径，在压缩排期与预算约束下按期交付。',
      en: 'Own end-to-end launch storyline, demo scripts, competitive differentiation, and cross-functional alignment under compressed timelines and tight budgets.',
    },
    evidence: {
      zh: '代表案例：小米智能门铃 4 & 4 Pro 以 1.3 倍单品预算同步上市，排期提前 1 个月交付。',
      en: 'Featured in: Xiaomi Smart Doorbell 4 & 4 Pro dual launch on 1.3× budget, 1 month early.',
    },
  },
  {
    index: '03.',
    title: { zh: 'Vibe Coding 交互原型交付', en: 'Hands-On Vibe Coding Delivery' },
    subtitle: { zh: 'Cursor · Claude · Codex · 独立上线', en: 'Cursor · Claude · Codex · Solo Shipping' },
    summary: {
      zh: '熟练使用 AI 编程工具将定位文案、定价模型与功能卖点直接转化为可点击的网页与小工具，把想法从构思到可分享链接压缩至天级。',
      en: 'Use AI coding tools to turn messaging, pricing models, and feature demos into clickable web tools in days without waiting on engineering sprints.',
    },
    evidence: {
      zh: '代表交付：本双语作品集及内置 5 个交互原型（含手势隔空控花实拍演示）。',
      en: 'Featured in: This bilingual site plus 5 interactive prototypes (incl. webcam hand-gesture demo).',
    },
  },
  {
    index: '04.',
    title: { zh: '首用闭环诊断与数据迭代', en: 'First-Value Path & Data Iteration' },
    subtitle: { zh: '首用路径 · 转化归因 · 持续优化', en: 'First-Task Success · Attribution · Iteration' },
    summary: {
      zh: '关注从落地页认知到“首次成功完成核心任务”的真实转化链路，拒绝只看曝光自嗨；对关键节点建立可量化的验证与埋点复盘框架。',
      en: 'Focus on the full path from landing-page promise to first successful task completion—building structured measurement frameworks for every launch.',
    },
    evidence: {
      zh: '代表案例：A810 首用路径拆解（安装→确认录制→回看取证）与 4 维定价测算框架。',
      en: 'Featured in: A810 first-value path audit & Mijia 4-factor pricing model.',
    },
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'a810',
    index: '01',
    category: { zh: '定位克制 · 承诺边界复盘', en: 'Restrained Positioning · Trust Audit' },
    timeframe: { zh: '2023 · 70mai 旗舰新品', en: '2023 · 70mai Flagship Launch' },
    company: { zh: '七十迈（小米生态链）', en: '70mai (Xiaomi Ecosystem)' },
    title: {
      zh: '70mai A810 4K 旗舰复盘：守住「能演示 vs 能承诺」边界',
      en: '70mai A810: Building 4K Flagship Trust via "Demo vs. Promise" Audits',
    },
    oneLiner: {
      zh: '联宣沉淀 1,000 万+ PV；更关键的是上市后主动复盘 4 处体验预期差，把用户的「验证成本」压到 3 秒。',
      en: 'Generated 10M+ co-branded PV, then audited 4 real post-launch expectation gaps to cut buyer proof friction down to 3 seconds.',
    },
    image: assetUrl('/assets/opt/a810-lead.webp'),
    imageAlt: {
      zh: '70mai A810 4K 旗舰行车记录仪车内前挡实装图',
      en: '70mai A810 4K flagship dashcam installed behind windshield facing modern architecture',
    },
    imageFit: 'cover',
    imagePosition: 'object-[62%_42%]',
    imageDarkBg: true,
    originalLinks: [
      {
        label: { zh: '原站上市策划页', en: 'Original Launch Page' },
        href: ORIGINAL_URLS.productPlanning,
      },
      {
        label: { zh: '原站《南疆行》联宣页', en: 'Original Campaign Page' },
        href: ORIGINAL_URLS.jointPromotion,
      },
    ],
    metrics: [
      { value: { zh: '1,000 万+', en: '10M+ PV' }, label: { zh: '《南疆行》联宣累计 PV', en: 'Co-Branded Campaign PV' } },
      { value: { zh: '65%', en: '65%' }, label: { zh: '老客调研中 A800 升级意向', en: 'A800 Upgrade Intent (Survey)' } },
      { value: { zh: '6,000 km', en: '6,000 km' }, label: { zh: '跨场景实测与 13 项竞品对比', en: 'Road Test & 13 Comparisons' } },
    ],
    hrBullets: [
      {
        zh: '基于用户定性调研识别核心升级群体（老客中 65% 来自 A800 升级意向），确立「索尼 IMX678 + STARVIS 2 夜视影像旗舰」差异化站位。',
        en: 'Used qualitative research (65% of returning buyers upgrading from A800) to anchor differentiation on Sony IMX678 + STARVIS 2 night imaging.',
      },
      {
        zh: '策划中关村在线《南疆行》与索尼 4K 大师背书联合宣发，项目沉淀阅读量超 1,000 万 PV。',
        en: 'Led ZOL "Nanjiang Journey" campaign with Sony 4K master endorsement, generating 10M+ PV.',
      },
      {
        zh: '上市后主动完成跨模块复盘：定位并优化「实拍原片验证路径长」「前 4K / 后 1080P 预期差」与「价格 SKU 表达清晰度」三大转化卡点。',
        en: 'Audited post-launch friction across footage verification, 4K front vs. 1080P rear clarity, and launch SKU pricing communication.',
      },
    ],
    deepDive: {
      background: {
        zh: '行车记录仪进入存量换机周期，竞品各自占据清晰标签（盯盯拍=互联、海康=安防、360=AI 辅助）。A810 作为 70mai 旗舰换代，需要用普通车主听得懂的语言解释「为什么值得为 4K 旗舰买单」。',
        en: 'In a mature dashcam upgrade market, rivals owned clear labels (DDPAI = connectivity, Hikvision = security, 360 = AI). A810 needed a plain-language reason why drivers should pay flagship prices for 4K imaging.',
      },
      roleAndScope: {
        zh: '市场策划主管（GTM 负责人）：统筹用户研究提炼、定位与卖点架构、联宣内容策划（《南疆行》/ 实拍验证素材）及上市后跨模块复盘诊断。',
        en: 'Marketing Planning Lead (GTM Owner): Owned research synthesis, positioning hierarchy, co-branded content campaigns, and post-launch cross-functional audit.',
      },
      challenge: {
        zh: '旗舰硬件参数（IMX678、STARVIS 2、HDR）对普通车主过于晦涩；同时 4K 实拍画质极易在电商详情页与短视频平台被压缩失真，导致「看参数很强、下单前不放心」。',
        en: 'Specs like IMX678 and STARVIS 2 meant little to everyday drivers, while compressed e-commerce images undermined trust in true 4K night clarity before purchase.',
      },
      positioningStrategy: {
        zh: '放弃堆砌传感器术语，把核心承诺收束为「夜间也能拍清车牌与暗部细节的 4K 旗舰」，用真实 6,000 公里南疆路测与夜间对比样片替代空泛形容词，并围绕「装得上 → 确认在录 → 关键时刻调得出清晰片段」定义首用价值闭环。',
        en: 'Dropped sensor jargon in favor of one concrete promise: readable license plates and shadow detail at night—backed by 6,000 km road-test footage and anchored on the first-value path (install → confirm recording → retrieve clear clip).',
      },
      executionSteps: [
        {
          stage: { zh: '01. 调研与竞品错位', en: '01. Research & Competitive Framing' },
          detail: {
            zh: '结合天猫新客与老客访谈，锁定 A800 换代升级核心人群，避开「全能 AI」红海词，死磕「夜视 4K 影像确定性」。',
            en: 'Mapped returning A800 upgraders vs. new Tmall buyers; avoided crowded "AI" claims to own verifiable 4K night imaging.',
          },
        },
        {
          stage: { zh: '02. 真实路测与权威背书', en: '02. Real-World Proof & Authority' },
          detail: {
            zh: '联合中关村在线打造《南疆行》6,000 公里多路况实测专题 + 索尼 4K 影像背书，产出 13 组实拍对比素材，累计 1,000 万+ PV。',
            en: 'Partnered with ZOL on a 6,000 km multi-terrain showcase and Sony 4K endorsement, producing 13 head-to-head comparisons (10M+ PV).',
          },
        },
        {
          stage: { zh: '03. 上市后跨模块复盘诊断', en: '03. Post-Launch Cross-Diagnosis' },
          detail: {
            zh: '逐条核对官网/详情页宣传口径与海内外评测反馈（含 PCWorld 海外实测），系统识别 4 处「演示很强但用户感知折损」的断点。',
            en: 'Audited official messaging against domestic and overseas reviews (including PCWorld) to isolate 4 trust-eroding friction points.',
          },
        },
      ],
      diagnosis: [
        {
          dimension: { zh: '证据验证摩擦', en: 'Proof Friction' },
          demoClaim: { zh: '6,000km 路测与 13 组实拍对比原片', en: '6,000 km test & 13 comparison clips' },
          promiseBoundary: { zh: '原片放在网盘外链中，多数用户在决策前不会跳转下载', en: 'Raw proof sat behind cloud-drive links few shoppers click before buying' },
          action: { zh: '改为首屏嵌入式原画对比滑块，让用户 3 秒内直接验证', en: 'Embed interactive before/after comparison directly above the fold' },
        },
        {
          dimension: { zh: '前后双录预期差', en: 'Front vs. Rear Spec Gap' },
          demoClaim: { zh: '主打「4K 超清双录」整体心智', en: 'Headline "4K Ultra-HD Dual Recording"' },
          promiseBoundary: { zh: '海外实测（PCWorld）指出前 4K + 后 1080P 存在预期落差', en: 'PCWorld review flagged expectation gap between 4K front & 1080P rear' },
          action: { zh: '明确标注「前录真 4K + 后录 1080P 辅助」，用透明换取长期信任', en: 'State "True 4K Front + 1080P Rear Assist" explicitly upfront' },
        },
        {
          dimension: { zh: '价格与 SKU 口径', en: 'Pricing & SKU Clarity' },
          demoClaim: { zh: '4 月 25 日 848 元与 5 月 5 日 699 元双口径并存', en: '¥848 (Apr 25) vs. ¥699 (May 5) launch pricing overlap' },
          promiseBoundary: { zh: '单机/套装版本差异未在首屏说透，易引发比价疑虑', en: 'Standalone vs. bundle distinctions blurred across touchpoints' },
          action: { zh: '统一首发价目表与套装对照卡，降低下单前反复咨询成本', en: 'Standardize a single launch SKU comparison matrix across all channels' },
        },
      ],
      outcomes: [
        { zh: '《南疆行》联合影像专题沉淀 1,000 万+ PV，稳固 70mai 在 4K 旗舰价位段的专业影像认知。', en: 'Generated 10M+ PV via the Nanjiang 4K showcase, anchoring 70mai as the night-imaging flagship.' },
        { zh: '该方法论直接落地至迭代旗舰 A810 Pro 详情页改版（用户语言 + 卖点可视化）：上新首月对比 M800，天猫转化率提升 115.63%（2.76% vs 1.28%）、跳出率降 18.20%，京东转化率提升 269.85%（5.03% vs 1.36%）。', en: 'Carried this framework into the A810 Pro PDP overhaul (user language + visual proof): Month-1 vs. M800 lifted Tmall CVR +115.63% (2.76% vs 1.28%), cut bounce -18.20%, and lifted JD CVR +269.85% (5.03% vs 1.36%).' },
      ],
      reflection: {
        zh: '这与 AI Personal Agent 极其相似：Demo 里最惊艳的能力，往往不是用户第一次上手最稳的体验。好的产品营销不是把话说满，而是把「能稳定兑现的价值」讲透，并用真实转化率与跳失率验证哪种说法有效。',
        en: 'Just like an AI Personal Agent, the flashiest demo rarely equals the most reliable first-time experience. Strong product marketing clarifies what reliably works and verifies every claim through conversion and bounce data.',
      },
      measurementFocus: [
        { zh: '实测已验证结果（A810 Pro 落地页改版首月）：天猫转化率 2.76%（+115.63%）、跳出率 49.16%（-18.20%）、停留缩短 27.97%；京东转化率 5.03%（+269.85%）、停留缩短 12.57%。', en: 'Verified outcome (A810 Pro Month-1): Tmall CVR 2.76% (+115.63%), bounce 49.16% (-18.20%), dwell -27.97%; JD CVR 5.03% (+269.85%), dwell -12.57%.' },
        { zh: '首用闭环指标：首次安装完成率、首次成功回看/导出录像完成率与找片耗时。', en: 'First-value KPIs: First-time install completion, first successful clip retrieval rate, and time-to-clip.' },
      ],
    },
  },
  {
    id: 'doorbell-4',
    index: '02',
    category: { zh: '多版本分层 · 高压首发', en: 'Tier Differentiation · Fast Launch' },
    timeframe: { zh: '2025 · 小米 S 级双子星新品', en: '2025 · Xiaomi S-Tier Twin Launch' },
    company: { zh: '七十迈 × 小米生态链', en: '70mai × Xiaomi Ecosystem' },
    title: {
      zh: '小米智能门铃 4 & 4 Pro：5 秒看懂升级差价，1.3× 预算提前 1 个月双发',
      en: 'Xiaomi Smart Doorbell 4 & 4 Pro: 5-Second Upgrade Clarity, Shipped 1 Month Early',
    },
    oneLiner: {
      zh: '用清晰场景梯队切分标准版与 Pro，避免内部互搏，众筹上市登顶品类热卖榜第一。',
      en: 'Cleanly separated Standard vs. Pro tiers on 1.3× a single-SKU budget to prevent cannibalization and hit #1 in category best-sellers.',
    },
    image: assetUrl('/assets/opt/doorbell-4pro.webp'),
    imageAlt: {
      zh: '小米智能门铃 4 Pro 超清双摄智能安防主视觉',
      en: 'Xiaomi Smart Doorbell 4 Pro dual-camera studio hero visual',
    },
    imageFit: 'cover',
    imagePosition: 'object-center',
    imageDarkBg: true,
    originalLinks: [
      {
        label: { zh: '原站上市策划页', en: 'Original Launch Page' },
        href: ORIGINAL_URLS.productPlanning,
      },
      {
        label: { zh: '原站详情与视觉页', en: 'Original Product Detail' },
        href: ORIGINAL_URLS.productDetails,
      },
    ],
    metrics: [
      { value: { zh: '品类第一', en: '#1 Rank' }, label: { zh: '上市后稳居品类热卖榜前列', en: 'Category Best-Seller Rank' } },
      { value: { zh: '1.3× 预算', en: '1.3× Budget' }, label: { zh: '撬动双旗舰 SKU 同步交付', en: 'Covered 2 Flagship SKUs' } },
      { value: { zh: '提前 1 个月', en: '1 Mo Early' }, label: { zh: '压缩排期按质完成众筹首发', en: 'Pulled-Forward Crowdfunding' } },
    ],
    hrBullets: [
      {
        zh: '针对 25–40 岁都市青年家庭，明确切分两款 SKU 心智：门铃 4 主打极简入门看家，4 Pro 聚焦「500 万超清双摄 / 2.5K / 180° 广角 / 夜视升级」。',
        en: 'Segmented 25–40 urban households clearly: Doorbell 4 for minimalist entry security vs. 4 Pro for 5MP dual-cam, 2.5K, 180° view, and night vision.',
      },
      {
        zh: '面对上市节点提前 1 个月且叠加包装并行交付，重构 8 周 GTM 节拍（W1–W2 定位 → W3–W4 口径手册 → W5–W6 3D/详情页/包装 → W7–W8 众筹与 KOL 矩阵）。',
        en: 'Rebuilt an 8-week GTM cadence when launch moved up by 1 month alongside parallel packaging deliverables.',
      },
      {
        zh: '通过共用视觉资产框架与模块化卖点脚本，仅用 1.3 倍单品预算完成双 SKU 全套详情页、3D 动画与种草内容。',
        en: 'Used modular visual systems and shared asset frameworks to deliver both SKUs at 1.3× single-SKU cost.',
      },
    ],
    deepDive: {
      background: {
        zh: '智能门铃品类进入双摄升级周期，小米需要同时推出标准版（门铃 4）与高配版（门铃 4 Pro）。如果两款产品对外口径模糊，不仅会造成内部互搏，还会拉高消费者的选购决策成本。',
        en: 'As smart doorbells shifted to dual-camera setups, Xiaomi needed to launch Doorbell 4 and 4 Pro together without cannibalization or buyer confusion.',
      },
      roleAndScope: {
        zh: '项目 GTM 统筹负责人：独立负责双品定位区隔、核心卖点体系、小米渠道评审对齐、3D 与详情页监制、包装并行推进及众筹期 KOL 传播节奏。',
        en: 'GTM Launch Lead: Owned dual-SKU positioning split, messaging playbook, Xiaomi stakeholder reviews, 3D/PDP supervision, packaging alignment, and crowdfunding KOL rollout.',
      },
      challenge: {
        zh: '三重高压并发：① 两款产品价格带相邻，极易说不清“为什么要加钱买 Pro”；② 业务要求整体上市提前 1 个月；③ 双 SKU 预算仅获批单品的 1.3 倍。',
        en: 'Three simultaneous constraints: adjacent price tiers risking upgrade confusion, a 1-month schedule pull-forward, and only 1.3× single-SKU budget for two flagship products.',
      },
      positioningStrategy: {
        zh: '制定「一屏看懂选哪款」的阶梯式卖点架构：门铃 4 守住“好装、好用、清晰看门前”的基础确定性；门铃 4 Pro 将升级价值锚定在“门前+地面快递死角全覆盖（超清双摄 2.5K + 180° 广角 + 强夜视）”，让普通消费者 5 秒内看懂差价买的是什么。',
        en: 'Built a 5-second tier ladder: Doorbell 4 anchored reliable everyday front-door viewing, while 4 Pro anchored zero-blind-spot package & night protection (5MP dual-cam, 2.5K, 180°).',
      },
      executionSteps: [
        {
          stage: { zh: 'W1–W2 · 参数转译与双品区隔', en: 'W1–W2 · Spec Translation & Tier Split' },
          detail: {
            zh: '完成竞品矩阵盘点与 25–40 岁租房/自住场景拆解，输出双 SKU 差异化一页纸与小米评审终稿。',
            en: 'Mapped competitor specs and urban living scenarios into a 1-page tier split approved by Xiaomi stakeholders.',
          },
        },
        {
          stage: { zh: 'W3–W4 · 统一口径与脚本定稿', en: 'W3–W4 · Playbook & Script Lock' },
          detail: {
            zh: '锁定详情页故事线、3D 镜头拆解脚本与 FAQ，提前拉齐客服、渠道与平台运营的对外口径。',
            en: 'Locked PDP storyline, 3D visual scripts, and FAQ so channel, platform, and support teams spoke one language.',
          },
        },
        {
          stage: { zh: 'W5–W6 · 复用架构控成本并行交付', en: 'W5–W6 · Modular Production on 1.3× Budget' },
          detail: {
            zh: '设计可复用的光影场景与 3D 镜头资产，同步完成双 SKU 详情页、主图与外包装落地。',
            en: 'Reused studio lighting setups and 3D rigs to ship both PDPs, hero imagery, and packaging on budget.',
          },
        },
        {
          stage: { zh: 'W7–W8 · 众筹引爆与 KOL 矩阵', en: 'W7–W8 · Crowdfunding & KOL Rollout' },
          detail: {
            zh: '按期上线小米有品众筹并联动科技/家居达人集中演示双摄看快递场景，推动产品登顶品类热卖榜。',
            en: 'Launched Xiaomi crowdfunding on time with creator demos of package-monitoring angles, climbing to #1 best-seller.',
          },
        },
      ],
      outcomes: [
        { zh: '提前 1 个月高质量交付双 SKU 全套上市物料，实际预算控制在单品的 1.3 倍以内。', en: 'Shipped full dual-SKU launch assets 1 month ahead of original schedule within 1.3× budget.' },
        { zh: '产品上市后表现强劲，稳居智能门铃品类热卖榜第一梯队。', en: 'Achieved top #1 category best-seller momentum immediately post-launch.' },
      ],
      reflection: {
        zh: 'AI 产品的免费版 / Pro 订阅分层，本质上与硬件双 SKU 错位定位完全同构——如果无法用一句场景话术说清 Pro 解决了哪个“不可替代的痛点”，用户就不会为升级付费。',
        en: 'Free vs. Pro AI subscription tiers follow the exact same principle as dual-SKU hardware: if you cannot explain the upgrade pain point in one concrete scenario, users will not pay.',
      },
      measurementFocus: [
        { zh: '版本结构监控：对比标准版与 Pro 版本的详情页停留、加购比与最终销量占比，检验阶梯定价是否健康。', en: 'Tier mix tracking: Compare PDP dwell, add-to-cart, and unit share between Standard and Pro tiers.' },
        { zh: '内容复用 ROI：跟踪模块化视觉框架在双品同步交付中的制作周期缩短与单品制作成本降幅。', en: 'Production ROI: Measure turnaround compression and per-SKU asset cost efficiency across shared rigs.' },
      ],
    },
  },
  {
    id: 'mijia-pet',
    index: '03',
    category: { zh: '商业算账 · 视觉差异化', en: 'Unit Economics · Visual USP' },
    timeframe: { zh: '2024 · 米家智能宠物双品', en: '2024 · Mijia Smart Pet Duo' },
    company: { zh: '七十迈 × 米家生态链', en: '70mai × Mijia Ecosystem' },
    title: {
      zh: '米家智能宠物双品：红海 4 维定价算账与「俯拍 0 盲区」差异化突围',
      en: 'Mijia Smart Pet Duo: 4-Factor Margin Math & Zero-Blind-Spot Differentiation',
    },
    oneLiner: {
      zh: '在 ¥149 红海价格战中算清毛利安全区，并用单一视觉记忆点打穿同质化竞争、带动水粮联购。',
      en: 'Modeled safe launch margins against ¥149 red-ocean rivals and broke through look-alike feeders with one visual hook that lifted bundle adoption.',
    },
    image: assetUrl('/assets/opt/fountain-2.webp'),
    imageAlt: {
      zh: '米家智能宠物饮水机 2 家居人宠互动实景图',
      en: 'Mijia Smart Pet Fountain 2 home lifestyle scene with owner and cat',
    },
    imageFit: 'cover',
    imagePosition: 'object-[50%_78%]',
    imageDarkBg: false,
    originalLinks: [
      {
        label: { zh: '原站上市策划页', en: 'Original Launch Page' },
        href: ORIGINAL_URLS.productPlanning,
      },
      {
        label: { zh: '原站详情与视觉页', en: 'Original Product Detail' },
        href: ORIGINAL_URLS.productDetails,
      },
    ],
    metrics: [
      { value: { zh: '4 维度', en: '4 Factors' }, label: { zh: 'BOM / 平台扣点 / 竞品 / 生态毛利模型', en: 'BOM, Platform Fee, Rival & Margin Model' } },
      { value: { zh: '0° 盲区', en: '0° Blind Spot' }, label: { zh: '「黄金眼俯拍碗口」直击竞品遮挡痛点', en: 'Top-Down Bowl Cam vs. Side-Mount Rivals' } },
      { value: { zh: '3 个月', en: '3 Months' }, label: { zh: '跨春节供应链停摆极限冲刺上市', en: 'Shipped Across Spring Festival Freeze' } },
    ],
    hrBullets: [
      {
        zh: '饮水机 2：构建 4 维定价测算模型（BOM 成本 × 小米平台扣点 × ¥149 竞品锚点 × 生态链净利），并在下文交互区还原为可实时调参的沙盘工具。',
        en: 'Fountain 2: Built a 4-factor pricing calculator (BOM × platform fee × ¥149 rival anchor × net margin), recreated live in the interactive lab below.',
      },
      {
        zh: '喂食器 2 可视版：捕捉竞品「侧装镜头易被食盆/宠头遮挡」痛点，提炼「黄金眼俯拍碗口 0 盲区」单一记忆点，推动喂食+饮水套餐联购。',
        en: 'Feeder 2 Visual: Spotted side-mounted camera occlusion on rival feeders and coined the "Golden-Eye top-down zero-blind-spot" narrative to drive dual-product bundles.',
      },
      {
        zh: '跨越春节供应链停摆与跨公司老一代客服交接断层，3 个月内完成两款米家新品从策略到上市闭环。',
        en: 'Bridged a cross-company legacy support handoff and Spring Festival factory freeze to ship on time in 3 months.',
      },
    ],
    deepDive: {
      background: {
        zh: '智能宠物饮水与喂食赛道高度内卷，主流竞品集中在 ¥149 附近打价格战；同时米家上一代产品涉及跨公司研发与客服交接，新品既要承接老用户信任，又要在有限 BOM 下跑通商业毛利。',
        en: 'Smart pet hardware faced intense price wars around ¥149 while requiring a smooth brand and customer-service transition from a prior external partner.',
      },
      roleAndScope: {
        zh: '市场策划主管：负责商业定价测算、差异化核心卖点定义、跨公司历史客诉排查与套餐联购传播策略。',
        en: 'Marketing Planning Lead: Owned commercial pricing modeling, core feature positioning, legacy support risk audit, and bundle marketing strategy.',
      },
      challenge: {
        zh: '① 价格定高了拼不过 ¥149 红海竞品，定低了无法覆盖小米平台扣点与生态链毛利；② 市面可视喂食器普遍把镜头装在机身正面，拍不到碗里还剩多少粮；③ 3 个月冲刺期横跨春节工厂与供应商停工。',
        en: 'Balancing ¥149 competitor pressure with platform fees and margin; differentiating against look-alike front-camera feeders; shipping across a Spring Festival supply freeze.',
      },
      positioningStrategy: {
        zh: '饮水机 2 用数据算清众筹定价安全区并前置化解老款用户对清洁/滤芯的顾虑；喂食器 2 可视版聚焦「养宠人出门最焦虑的不是看不见猫，而是看不见碗里到底有没有出粮」，用“黄金眼俯拍碗口”一句讲透结构优势，并将两款新品打包成“科学饮食安心套装”。',
        en: 'Anchored Fountain 2 on transparent pricing and easy-clean trust; reframed Feeder 2 around pet owners’ real anxiety—seeing whether food actually dispensed into the bowl—and bundled both devices into one worry-free feeding system.',
      },
      executionSteps: [
        {
          stage: { zh: '01. 四维定价与毛利沙盘', en: '01. 4-Factor Margin Modeling' },
          detail: {
            zh: '联合产品与供应链测算不同众筹价位与扣点组合下的净毛利，输出可直接辅助管理层拍板的测算模型。',
            en: 'Modeled BOM, platform commission, and ¥149 rival benchmarks to give leadership clear launch pricing bands.',
          },
        },
        {
          stage: { zh: '02. 竞品盲区拆解与「黄金眼」命名', en: '02. Rival Blind-Spot Audit & Naming' },
          detail: {
            zh: '实测主流侧拍竞品画面，提炼俯拍碗口 0 盲区的直观对比画面，作为首图与视频前 3 秒钩子。',
            en: 'Compared rival side-view footage head-to-head to make the top-down bowl view the unmistakable 3-second hook.',
          },
        },
        {
          stage: { zh: '03. 跨公司客诉预案与联购落地', en: '03. Support Transition & Bundle Launch' },
          detail: {
            zh: '梳理上一代高频客诉提前写入新版 FAQ 与详情页提示，同步推动饮水机+喂食器组合场景种草。',
            en: 'Audited legacy customer tickets to pre-empt objections in new FAQs and launched paired feeding + hydration bundles.',
          },
        },
      ],
      outcomes: [
        { zh: '3 个月跨春节按期交付双品上市，定价测算逻辑获业务与平台方认可并沉淀为团队复用工具。', en: 'Delivered both Mijia launches on time across the Spring Festival freeze; pricing framework adopted as a reusable team tool.' },
        { zh: '「俯拍看碗」成为清晰差异化记忆点，有效拉开与同价位竞品的视觉与功能区隔。', en: 'Top-down bowl visibility established an immediately memorable edge against look-alike competitors.' },
      ],
      reflection: {
        zh: '好的产品营销必须懂账本。无论是硬件众筹定价还是 AI Personal Agent 订阅定价，都要把“用户觉得值”和“商业算得过账”放在同一张表里推演。',
        en: 'Great product marketing understands unit economics—whether pricing smart hardware or an AI Personal Agent subscription, user perceived value and margin math must live in the same model.',
      },
      measurementFocus: [
        { zh: '商业健康度：跟踪不同众筹价档下的转化弹性、单台净毛利与退货率。', en: 'Unit economics: Track price elasticity, net margin per unit, and return rates across launch tiers.' },
        { zh: '组合拉动：观察喂食器+饮水机双品套餐联购占比，验证场景化组合叙事对客单价的提升。', en: 'Bundle lift: Measure dual-device bundle attachment rate and average order value expansion.' },
      ],
    },
  },
];

export const AGENT_SCENARIOS: AgentScenario[] = [
  {
    id: 'weekly-brief',
    label: { zh: '跨应用整理周报与待办', en: 'Cross-App Weekly Digest' },
    userNeed: {
      zh: '周一早上自动汇总上周微信/邮件/日程中的关键结论，生成可发给老板的周报草稿与本周待办。',
      en: 'Summarize last week’s chats, emails, and calendar notes every Monday into a manager-ready brief and action list.',
    },
    canDemo: {
      zh: '演示环境：预置干净聊天记录与固定模板，30 秒一键生成结构化周报并自动发送至群聊。',
      en: 'In Demo: Clean sample threads + fixed template → 30-second one-click report auto-sent to team chat.',
    },
    canPromise: {
      zh: '对外承诺：汇总你授权的文档/邮件与日程，生成带原文溯源链接的周报草稿，由你确认后一键发送。',
      en: 'Safe Promise: Synthesizes authorized emails, docs, and calendar events into a source-linked draft ready for your one-tap approval.',
    },
    failureModes: [
      { zh: '多群上下文混杂导致把“未定方案”误写为“已拍板结论”', en: 'Mixing tentative chat ideas with finalized decisions' },
      { zh: '未经人工确认自动群发，一旦出现数据错位即彻底摧毁用户信任', en: 'Auto-sending without review destroys trust on a single hallucinated number' },
      { zh: '隐私授权范围模糊，用户不敢在首次使用时接入全部工作消息', en: 'Unclear permission scope blocks first-time onboarding' },
    ],
    overpromisedCopy: {
      zh: '「全自动 AI 秘书，替你接管所有工作沟通，再也不用写周报。」（高风险：夸大自治度，首次出错即流失）',
      en: '"Fully autonomous AI secretary—takes over all work comms so you never write reports again." (High churn risk on first error)',
    },
    restrainedCopy: {
      zh: '「周一花 1 分钟审稿，不再花 1 小时翻记录——每条结论都附原始来源，确认后才发。」',
      en: '"Review in 1 minute instead of digging through threads for an hour—every bullet links to its source, sent only when you approve."',
    },
    firstTaskChecklist: [
      { zh: '新用户首次仅需连接 1 个数据源（如本周日程或单个文件夹）即可跑出第一份可见结果', en: 'Require only 1 data source on first run to produce immediate proof' },
      { zh: '输出卡片默认高亮「来源引用」与「一键修改」，把控制感还给用户', en: 'Highlight source citations and 1-tap edits to preserve user control' },
      { zh: '把“草稿采纳率”而非“生成字数”作为首周留存核心观测指标', en: 'Track draft adoption rate—not word count—as the core activation metric' },
    ],
  },
  {
    id: 'travel-compare',
    label: { zh: '跨平台比价与行程规划', en: 'Flight & Hotel Triage' },
    userNeed: {
      zh: '告诉 Agent“下周三去北京出差两天、靠近国贸、预算 2500”，帮我挑出最省心的机酒组合。',
      en: 'Ask the Agent for a 2-day Beijing trip near Guomao under ¥2,500 and get the cleanest flight + hotel shortlist.',
    },
    canDemo: {
      zh: '演示环境：在电脑与手机间自动打开多个订票 App，完成筛选、填表并直接替用户完成支付锁单。',
      en: 'In Demo: Opens multiple booking apps across desktop and phone, fills forms, and completes payment automatically.',
    },
    canPromise: {
      zh: '对外承诺：按你的时间、地段与报销标准筛选出 3 套可比方案并自动填好乘机人信息，停在支付确认页交给你拍板。',
      en: 'Safe Promise: Filters 3 transparent options matching your schedule and budget, pre-fills passenger details, and pauses at checkout for your final tap.',
    },
    failureModes: [
      { zh: 'OTA 动态票价与退改规则实时变化，自动扣款易引发高客单价客诉', en: 'Live fare/cancellation shifts make blind auto-checkout high liability' },
      { zh: 'App 弹窗/登录态失效导致跨端脚本中断，用户看到“卡死”却不知进度', en: 'App popups or expired logins stall UI automation without clear fallback' },
      { zh: '隐性偏好未显式确认（如红眼航班、发票类型），结果“符合预算但不合心意”', en: 'Unstated preferences (red-eye flights, invoice rules) lead to unusable picks' },
    ],
    overpromisedCopy: {
      zh: '「一句话全自动订好机票酒店，彻底告别打开任何旅游 App。」（高风险：涉及资金与不可逆退改）',
      en: '"Book flights and hotels completely hands-free in one sentence—never open a travel app again." (Financial liability risk)',
    },
    restrainedCopy: {
      zh: '「替你跑完比价、看退改和填表这些脏活，只留 3 套清楚方案在付款前等你点一下。」',
      en: '"Handles the price checks, fine print, and form filling—delivering 3 clear options paused right before payment."',
    },
    firstTaskChecklist: [
      { zh: '结果卡片清晰列出「总价 / 退改条件 / 通勤耗时」三栏对比，一眼可判', en: 'Display a scannable 3-column card: Total Price / Refund Policy / Commute Time' },
      { zh: '遇到验证码或登录过期时，1 秒切换为清晰的「需你接管这一步」轻量提示', en: 'Gracefully hand back control in 1 second on CAPTCHA or login walls' },
      { zh: '优先优化“首单方案点击进入下单页比例”，验证比价可信度', en: 'Measure shortlist-to-checkout click-through to validate trust in recommendations' },
    ],
  },
  {
    id: 'inbox-triage',
    label: { zh: '高优先级消息筛选与回复草稿', en: 'Priority Inbox & Reply Drafts' },
    userNeed: {
      zh: '每天上百封邮件与客户消息，帮我筛出今天必须回的 5 件事，并准备好符合我语气的回复草稿。',
      en: 'Filter hundreds of daily emails/messages down to the 5 urgent items needing action today, with tone-matched reply drafts.',
    },
    canDemo: {
      zh: '演示环境：实时监控收件箱，自动分类并替用户秒回所有常规咨询与日程邀约。',
      en: 'In Demo: Monitors inbox continuously and auto-replies to every routine inquiry and calendar invite.',
    },
    canPromise: {
      zh: '对外承诺：每天早晚两次把需要你拍板的高优消息聚合成一页清单，并为每条准备好 1 键可改的回复草稿。',
      en: 'Safe Promise: Delivers a twice-daily digest of high-stakes messages with editable 1-click reply drafts tailored to your tone.',
    },
    failureModes: [
      { zh: '把老板或关键客户的委婉催促误判为普通通知，造成漏回事故', en: 'Misclassifying subtle urgent requests from executives or key clients' },
      { zh: '“AI 味”过重的官腔回复让收件人反感，损害用户个人专业形象', en: 'Robotic AI-sounding replies damage the user’s personal credibility' },
      { zh: '持续推送打扰反而增加焦虑，违背“省心”初衷', en: 'Constant notifications create noise instead of calm delegation' },
    ],
    overpromisedCopy: {
      zh: '「24 小时替你秒回所有重要消息，实现真正的零未读。」（高风险：漏判与语气翻车代价极高）',
      en: '"Auto-replies 24/7 to every important message for effortless Inbox Zero." (High reputational risk)',
    },
    restrainedCopy: {
      zh: '「把 100 条噪音缩成今天必须回的 5 件事，草稿按你的说话习惯写好，改两个字就能发。」',
      en: '"Turns 100 noisy messages into the 5 that actually matter today—drafted in your voice, ready to tweak and send."',
    },
    firstTaskChecklist: [
      { zh: '首次体验提供「仅读不发」只读安全模式，消除用户授权顾虑', en: 'Offer a strict "Read-Only Draft Mode" on onboarding to remove permission fear' },
      { zh: '允许用户一键标记“重要联系人名单”，3 次反馈内即可显著提升筛选准确度', en: 'Let users pin VIP contacts so triage accuracy noticeably improves within 3 uses' },
      { zh: '观测指标聚焦「草稿未大幅重写直接发送率」与「7 日持续委派留存」', en: 'Measure low-edit send rate and Day-7 recurring delegation retention' },
    ],
  },
];

export const SECONDARY_WORKS: SecondaryWorkItem[] = [
  {
    id: 'bw500',
    year: '2024',
    title: { zh: '小米室外摄像机 BW500：海内外 S 级同步上市破局', en: 'Xiaomi Outdoor Camera BW500: Domestic & Global Sync Launch' },
    role: { zh: '中途接手 · 4 项目并发统筹', en: 'Mid-Flight Takeover · 4 Concurrent Launches' },
    outcome: {
      zh: '面对上市提前 1 个月与原 3D 供应商审核受阻，直接对齐小米负责人并紧急切换战略供应商，保质保量完成天猫众筹与海外同步发布。',
      en: 'Resolved vendor 3D quality failure via direct Xiaomi alignment and supplier switch under a 1-month pull-forward, shipping Tmall crowdfunding & Global launch on time.',
    },
    image: assetUrl('/assets/opt/bw500-outdoor.webp'),
    imageAlt: {
      zh: '小米室外摄像机 BW500 与太阳能板户外安装实景图',
      en: 'Xiaomi Outdoor Camera BW500 with solar panel mounted outdoors under roof eave',
    },
    imageFit: 'cover',
    imagePosition: 'object-[50%_58%]',
    imageBgClass: 'bg-[#173357]',
    originalLinks: [
      {
        label: { zh: '查看原站项目详情', en: 'View Original Case' },
        href: ORIGINAL_URLS.productPlanning,
      },
    ],
  },
  {
    id: 'official-site',
    year: '2023–2024',
    title: { zh: '70mai 国内品牌官网重构 & 行业首个 4K 影像平台', en: '70mai China Official Website & First 4K Footage Hub' },
    role: { zh: '策划负责人 · 设计与开发全链路对齐', en: 'Site Lead · Cross-Functional Design & Dev Alignment' },
    outcome: {
      zh: '主导官网信息架构策划、视觉与开发落地，并首创 4K 影像内容平台，承接 M800《云南色彩之旅》（400 万+ PV）等专题沉淀。',
      en: 'Led site IA, design, and engineering rollout plus a 4K footage hub hosting co-branded campaigns like M800 Yunnan Journey (4M+ PV).',
    },
    image: assetUrl('/assets/opt/official-site.webp'),
    imageAlt: {
      zh: '70mai 国内品牌官网与 4K 影像平台界面展示',
      en: '70mai China official website and 4K footage platform showcase',
    },
    imageFit: 'cover',
    imagePosition: 'object-top',
    imageBgClass: 'bg-white',
    originalLinks: [
      {
        label: { zh: '查看原站官网案例', en: 'View Website Case' },
        href: ORIGINAL_URLS.brandWebsite,
      },
      {
        label: { zh: '查看《云南色彩之旅》', en: 'View Yunnan Campaign' },
        href: ORIGINAL_URLS.jointPromotion,
      },
    ],
  },
  {
    id: 'brand-strategy',
    year: '2022–2025',
    title: { zh: '70mai 年度三端品牌策略 & MaiX IP 营销落地', en: '70mai Annual 3-End Brand Strategy & MaiX IP Rollout' },
    role: { zh: '品牌策划主管 · 全年传播节奏', en: 'Brand Planning Lead · Annual Campaign Architecture' },
    outcome: {
      zh: '打通消费者、渠道与小米生态三端叙事，统筹全年 17 个电商大促节点与脉冲式品牌事件，并主导 MaiX 品牌 IP 视觉与应用延展。',
      en: 'Aligned consumer, channel, and Xiaomi ecosystem narratives across 17 annual e-commerce nodes and MaiX brand IP extensions.',
    },
    image: assetUrl('/assets/opt/maix-ip.webp'),
    imageAlt: {
      zh: '70mai MaiX 品牌 IP 3D 渲染与线框建模视觉',
      en: '70mai MaiX brand IP 3D render and wireframe model visual',
    },
    imageFit: 'contain',
    imagePosition: 'object-center',
    imageBgClass: 'bg-black',
    originalLinks: [
      {
        label: { zh: '查看年度品牌策略', en: 'View Strategy Deck' },
        href: ORIGINAL_URLS.marketingStrategy,
      },
      {
        label: { zh: '查看 MaiX IP 专题', en: 'View MaiX IP' },
        href: ORIGINAL_URLS.ipMarketing,
      },
    ],
  },
  {
    id: 'agency-tvc',
    year: '2019–2020',
    title: { zh: '4A 广告代表作：顺丰同城（苏炳添 15s）/ 德业（海清 TVC）', en: '4A Agency Highlights: SF Express (Su Bingtian 15s) & Deye TVC' },
    role: { zh: '创意策划 · 30+ 品牌比稿与脚本', en: 'Creative Planner · 30+ Brand Pitches & Scripts' },
    outcome: {
      zh: '服务联合利华（力士/奥妙）、西门子、顺丰、德业、台铃、中远海运、林内等头部品牌，锤炼 15 秒核心卖点穿透力与高级视觉审美。',
      en: 'Delivered pitches and scripts for Unilever, Siemens, SF Express, Deye, and Rinnai—honing 15-second message clarity and visual taste.',
    },
    image: assetUrl('/assets/opt/agency-tvc.webp'),
    imageAlt: {
      zh: '4K 影像与品牌影视实景画面',
      en: 'Cinematic 4K ocean dusk vehicle interior visual frame',
    },
    imageFit: 'cover',
    imagePosition: 'object-center',
    imageBgClass: 'bg-zinc-950',
    originalLinks: [
      {
        label: { zh: '查看原站视频与 TVC 页', en: 'View Video & TVC Reel' },
        href: ORIGINAL_URLS.videoTvc,
      },
    ],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: '70mai',
    period: '2020.11 — 2026.05',
    company: { zh: '七十迈数字科技有限公司（小米生态链）', en: '70mai Digital Technology (Xiaomi Ecosystem)' },
    role: { zh: '市场策划主管 · 核心新品 GTM 负责人', en: 'Marketing Planning Lead · Flagship GTM Owner' },
    location: { zh: '上海', en: 'Shanghai' },
    keyMetrics: {
      zh: '11 款 S 级首发 · 详情页转化率京东 +270% / 天猫 +115% · 6,000 万+ 联宣 PV',
      en: '11 S-Tier Launches · Verified PDP CVR +270% JD / +115% Tmall · 60M+ PV',
    },
    roleFocus: {
      zh: '产品定位与承诺边界 · 详情页转化归因与分渠道迭代 · 商业定价分层 · 海内外首发与 AI 原型交付',
      en: 'Positioning & Trust Boundaries · PDP Conversion Attribution · Pricing & Tiering · Global GTM & AI Prototyping',
    },
    summary: {
      zh: '统筹小米、米家及 70mai 自研智能硬件（智能安防、智能宠物、车载 4K 影像）从 0 到 1 上市全链路，直接面向产品、研发、视觉、渠道与小米平台方统一对外叙事与转化闭环。',
      en: 'Led end-to-end 0-to-1 GTM across Xiaomi, Mijia, and 70mai smart security, pet, and 4K imaging product lines—unifying positioning, pricing, creative production, and channel alignment.',
    },
    highlights: [
      {
        zh: '【落地页转化验证与分渠道迭代】推动旗舰详情页从参数堆砌转向「用户语言 + 卖点可视化」：A810 Pro 首月对比 M800，天猫转化率提升 115.63%（跳失率降 18.20%、停留缩 27.97%），京东转化率提升 269.85%；A400 Pro 4K 京东转化率提升 106.69%（6.49% vs 3.14%），并复盘天猫负向波动（-31.25%）驱动分渠道内容迭代（含抖音 M310X-3K 兴趣电商卖点重排、20+ 车型专用适配与品牌信任背书）。',
        en: '[Verified Conversion Lift & Channel Iteration] Shifted flagship PDPs from spec lists to user-language visual proof: A810 Pro vs. M800 lifted Tmall CVR +115.63% (bounce -18.20%) and JD CVR +269.85%; A400 Pro 4K lifted JD CVR +106.69% (6.49% vs 3.14%) while diagnosing a -31.25% Tmall dip to drive channel-specific iterations (Douyin M310X-3K, 20+ car-model pages).',
      },
      {
        zh: '【多版本分层与高压交付】主导 11 款 S 级新品上市，多款常居品类热卖榜第一；小米门铃 4 & 4 Pro 以 1.3 倍单品预算同步推出双 SKU 并提前 1 个月交付；BW500 并发 4 项目临危接手，直连小米负责人切换战略一级供应商，守住国内众筹与 Global 同步窗口。',
        en: '[Tiering & High-Pressure Execution] Led 11 S-tier launches with multiple #1 best-sellers; shipped Doorbell 4 & 4 Pro 1 month early on 1.3× single-SKU budget; rescued BW500 across 4 concurrent projects via direct Xiaomi alignment and tier-1 vendor recovery.',
      },
      {
        zh: '【商业账本与场景转化】针对米家宠物饮水机 2 与喂食器 2 可视版建立 4 维定价毛利模型（BOM / 扣点 / 竞品锚点 / 净利），提炼“碗上俯拍 0 盲区”核心记忆点并推动水粮套餐联购；主导 70mai 国内官网重构与首个 4K 影像平台，联合宣发累计沉淀 6,000 万+ PV。',
        en: '[Unit Economics & Ecosystem Growth] Built a 4-factor margin model for Mijia Pet Fountain 2 and drove Feeder 2 Visual differentiation + bundle adoption; rebuilt 70mai China website and 4K footage hub (60M+ combined campaign PV).',
      },
      {
        zh: '【Vibe Coding 实战落地】深度引入 Cursor / Claude / Codex / Gemini 工具链，将定价测算、并发风控、手势视觉交互与 Personal Agent 卖点校验独立转化为可在线体验的网页原型，把营销验证周期压缩至天级。',
        en: '[Vibe Coding Shipping] Adopted Cursor, Claude, Codex, and Gemini to independently ship live interactive pricing sandboxes, gesture web demos, and launch validation tools in days.',
      },
    ],
    agentFit: {
      zh: '详情页转化率/跳出率归因与分渠道迭代 → Personal Agent 落地页主张 A/B 测试与新用户首用转化优化；多 SKU 错位分层 → Free/Pro 订阅价值阶梯；Vibe Coding 独立上线 → 天级交付可交互验证页。',
      en: 'PDP conversion/bounce attribution → Personal Agent landing-page A/B testing & first-task activation; dual-SKU tiering → Free/Pro clarity; Vibe Coding → day-level interactive pages.',
    },
  },
  {
    id: 'shundong',
    period: '2019.09 — 2020.11',
    company: { zh: '顺动国际传媒（4A 广告）', en: 'Shundong International Media (4A Agency)' },
    role: { zh: '创意策划 · 品牌 TVC 与核心卖点脚本', en: 'Creative Planner · Brand TVC & Positioning Scripts' },
    location: { zh: '上海', en: 'Shanghai' },
    keyMetrics: {
      zh: '30+ 头部品牌比稿 · 15 秒核心卖点穿透 · 顶级商业影视审美',
      en: '30+ Tier-1 Brand Pitches · 15s Hook Precision · Commercial Film Craft',
    },
    roleFocus: {
      zh: '一句话核心主张提炼 · 15s / 60s 影视分镜脚本 · 消费品与科技大客户提案',
      en: 'Single-Minded Propositions · 15s/60s Video Scripts · Tier-1 Pitch Strategy',
    },
    summary: {
      zh: '负责头部消费品与工业科技品牌的 TVC 创意比稿、单一核心卖点提炼与分镜脚本撰写，在高密度比稿节奏下锤炼出“15 秒让普通人记住产品价值”的克制表达力。',
      en: 'Owned TVC concept pitches, single-minded value propositions, and storyboards for tier-one consumer and industrial brands—honing crisp 15-second clarity and high visual taste.',
    },
    highlights: [
      {
        zh: '累计主导及参与 30+ 品牌广告与产品片比稿，落地代表作包括顺丰同城（苏炳添 15s 极速心智片）、德业（海清品牌 TVC）等。',
        en: 'Led and contributed to 30+ brand film pitches, shipping flagship campaigns including SF Express (Su Bingtian 15s) and Deye (Hai Qing TVC).',
      },
      {
        zh: '服务联合利华（力士、奥妙）、西门子、台铃、中远海运、林内、中联重科等跨行业头部客户，建立严谨的视觉把控标准与大众消费语境直觉。',
        en: 'Served Unilever (Lux, OMO), Siemens, Tailg, COSCO, Rinnai, and Zoomlion—building sharp consumer language instincts and high visual quality bars.',
      },
    ],
    agentFit: {
      zh: '将 4A 级“15 秒讲透单一价值”的脚本功底与视觉审美标准，直接用于 Personal Agent 首发演示视频、官网首屏 Slogan 与社媒破圈钩子。',
      en: 'Brings 4A-grade 15-second clarity and visual direction directly into Personal Agent launch demos, hero headlines, and social video hooks.',
    },
  },
  {
    id: 'frontop',
    period: '2018.03 — 2019.07',
    company: { zh: '凡拓数创（A 股创业板）', en: 'Frontop Digital Creative (Listed)' },
    role: { zh: '影视策划 · 三维可视化叙事', en: 'Film & Content Strategist · 3D Visual Narrative' },
    location: { zh: '广州 / 上海', en: 'Guangzhou / Shanghai' },
    keyMetrics: {
      zh: '大型标杆客户三维叙事 · 复杂结构可视化转译',
      en: 'Enterprise 3D Visualization · Complex Information Architecture',
    },
    roleFocus: {
      zh: '三维可视化脚本 · 复杂空间/系统信息结构化呈现 · 跨制片团队协作',
      en: '3D Storyboarding · Complex System Visualization · Production Alignment',
    },
    summary: {
      zh: '负责大型地产与城市规划项目的数字影视策略、文案撰写及三维视觉分镜对接，将复杂抽象的工程规划转化为直观易懂的视听叙事。',
      en: 'Owned digital film strategy, narrative structure, and 3D storyboard alignment for large-scale real estate and urban planning clients.',
    },
    highlights: [
      {
        zh: '服务万科、中建、碧桂园、华侨城等标杆客户，系统掌握三维可视化表达逻辑、复杂信息层级拆解及与技术/渲染团队的高效对接方式。',
        en: 'Served Vanke, CSCEC, Country Garden, and OCT, mastering 3D visualization workflows, structured storytelling, and smooth technical-creative collaboration.',
      },
    ],
    agentFit: {
      zh: '擅长将抽象、不可见的底层技术架构（如模型推理、跨端协作流程）转译为直觉化的视觉分镜与交互图示。',
      en: 'Translates invisible technical systems (agent reasoning, cross-app flows) into intuitive visual diagrams and storyboards.',
    },
  },
];

export const OPERATING_PHASES: OperatingPhase[] = [
  {
    id: 'positioning',
    num: '01',
    title: { zh: '定位定义与承诺边界', en: 'Positioning & Promise Boundary' },
    subtitle: { zh: '给谁用 · 办成什么事 · 能承诺到什么程度', en: 'Who It Serves · Job Done · Trust Limit' },
    principle: {
      zh: '反空泛 AI 话术：从用户真实委派痛点、竞品盲区与当前模型稳定边界出发，把「为什么选阶跃」写成一句普通人一听就想试的话，并在上线前主动标出不能过度承诺的雷区。',
      en: 'Skip AI buzzwords. Ground positioning in real delegation jobs, rival blind spots, and reliable capability boundaries—writing one plain-language reason to try while explicitly guarding against overpromises.',
    },
    hardwareProof: {
      zh: '70mai A810 避开行业“全能 AI”空话，死磕“夜间车牌也能拍清的 4K 旗舰”，并复盘识别“前 4K / 后 1080P”与原片验证摩擦，用透明换取转化信任。',
      en: 'On 70mai A810, skipped generic AI hype to own verifiable 4K night clarity—and audited front-vs-rear expectation gaps to protect buyer trust.',
    },
    agentPlaybook: {
      zh: '面向阶跃 Personal Agent：把“全自动替你接管一切”收束为具体高频刚需（如“周一 1 分钟审完周报”“停在付款前的 3 套机酒方案”），让用户敢交出第一次任务。',
      en: 'For StepFun Personal Agent: Replace vague "fully autonomous" claims with concrete high-frequency jobs ("1-minute Monday digest review", "3 travel options paused before checkout") so users dare delegate task #1.',
    },
    deliverables: [
      { zh: '目标人群分层与高频委派场景优先级矩阵', en: 'Audience segmentation & high-frequency delegation matrix' },
      { zh: '「能演示 vs 能承诺」对外口径边界手册', en: '"Can Demo vs. Can Promise" public messaging charter' },
      { zh: '普通人听得懂的一句话核心价值主张与竞品错位表', en: 'Plain-language positioning one-liner & competitive grid' },
    ],
    jdAlignment: {
      zh: '考察点：能否克制表达、讲人话，并避免“Demo 很强但首用翻车”的口碑反噬。',
      en: 'Evaluates: Restraint, plain-language clarity, and protecting first-run trust.',
    },
  },
  {
    id: 'launch',
    num: '02',
    title: { zh: '重大发布与付费分层', en: 'Launch Storyline & Tiering' },
    subtitle: { zh: '首发节奏 · 演示脚本 · 免费/付费梯队', en: 'Launch Cadence · Demo Script · Free vs. Pro' },
    principle: {
      zh: '重大发布靠的不是零散素材，而是一以贯之的故事线、可执行演示脚本、统一 FAQ 与清晰的免费/付费升级梯队，让产品、研发、增长、公关与渠道对外说同一套话。',
      en: 'Major releases rely on one coherent narrative, bulletproof demo scripts, unified FAQs, and unmistakable Free-vs-Pro tier value—keeping product, eng, growth, and PR aligned.',
    },
    hardwareProof: {
      zh: '小米智能门铃 4 & 4 Pro 用 1.3 倍单品预算同步上市并提前 1 个月交付，用「5 秒看懂标准版 vs Pro 差价」打穿双 SKU 错位；BW500 并发 4 项目破局保住海内外同步发布。',
      en: 'Shipped Xiaomi Doorbell 4 & 4 Pro 1 month early on 1.3× budget with a 5-second tier ladder; rescued BW500 across 4 concurrent projects for domestic + global sync launch.',
    },
    agentPlaybook: {
      zh: '面向阶跃 Personal Agent：为首版发布及关键版本设计「高频痛点 → 真实跨端操作演示 → 失败兜底说明 → Pro 订阅解锁价值」四段式脚本，统一官网、社媒与客服口径。',
      en: 'For StepFun Personal Agent: Structure launch scripts around real pain → cross-device task execution → graceful fallback → clear Pro upgrade value, unified across web, social, and support.',
    },
    deliverables: [
      { zh: '首发/大版本整体发布方案与 W1–W8 倒推排期', en: 'End-to-end launch plan & W1–W8 milestone schedule' },
      { zh: '发布会/官网/短视频统一演示脚本与高风险问答 FAQ', en: 'Unified demo scripts & objection-handling FAQ' },
      { zh: '免费版 vs 订阅付费版场景化价值分层卡与商业测算', en: 'Scenario-driven Free vs. Pro subscription ladder & margin math' },
    ],
    jdAlignment: {
      zh: '考察点：高压多线并发下的跨团队对齐能力，以及说清付费升级理由的商业化思维。',
      en: 'Evaluates: Cross-functional launch alignment under pressure & subscription monetization clarity.',
    },
  },
  {
    id: 'vibecoding',
    num: '03',
    title: { zh: 'Vibe Coding 天级原型验证', en: 'Day-Level Vibe Coding Delivery' },
    subtitle: { zh: '独立上线 · 交互演示 · 快速测反应', en: 'Solo Shipping · Live Demos · Rapid Testing' },
    principle: {
      zh: '当产品营销自己能用 AI 编程把想法直接做成可点击网页，就不再受限于研发排期或静态 PPT 沟通损耗——上午定好主张，当天就能发出可打开、可交互的落地页与结果卡片原型。',
      en: 'When product marketing ships clickable pages directly with AI coding, ideas stop waiting in engineering queues—turning positioning drafts into shareable interactive pages within days.',
    },
    hardwareProof: {
      zh: '主导 70mai 国内官网从 0 到 1 建设与开发对接；独立把米家宠物四维定价框架与 BW500 并发排期模型构建成可实时调参的网页沙盘（见上方实作区）。',
      en: 'Led 70mai China website rebuild end to end; independently turned Mijia 4-factor margin modeling and BW500 launch risk triage into live interactive web sandboxes above.',
    },
    agentPlaybook: {
      zh: '面向阶跃 Personal Agent：用 Cursor / Claude / Codex 快速产出可交互的功能体验落地页、可分享的 Agent 任务结果卡片原型与对比工具，拿真实链接直接测用户点击与反馈。',
      en: 'For StepFun Personal Agent: Build interactive landing pages, shareable task-result card prototypes, and scenario demos with Cursor/Claude/Codex to test real user reactions immediately.',
    },
    deliverables: [
      { zh: '可独立上线访问的高审美交互落地页与多模态体验页', en: 'Production-grade interactive landing pages & multimodal demos' },
      { zh: '可分享的 Personal Agent 任务完成结果卡片原型', en: 'Shareable Personal Agent task-outcome card prototypes' },
      { zh: '用于内部评审与增长实验的轻量化互动小工具', en: 'Lightweight interactive tools for alignment & growth experiments' },
    ],
    jdAlignment: {
      zh: '考察点：AI 原生工具动手力——能否不等研发排期，以天为单位交付可体验、可分享的营销资产。',
      en: 'Evaluates: Hands-on AI-native shipping speed without blocking on engineering sprints.',
    },
  },
  {
    id: 'measurement',
    num: '04',
    title: { zh: '数据归因与分渠道迭代', en: 'Conversion Attribution & Iteration' },
    subtitle: { zh: '落地页转化 · 跳出率归因 · 全球打法追踪', en: 'LP CVR · Bounce Attribution · Global Radar' },
    principle: {
      zh: '拒绝只看曝光自嗨：用真实的落地页转化率、跳出率、停留时长与首用成功率判断「哪种说法真正有效」；既敢用数据放大胜出方案，也直面负向波动按渠道心智持续调整。',
      en: 'Move past vanity views: judge which message actually works by post-launch conversion rate, bounce rate, decision speed, and first-task success—scaling winners while diagnosing channel-specific drops.',
    },
    hardwareProof: {
      zh: 'A810 Pro 改版（用户语言 + 卖点可视化）首月对比 M800：京东转化率 +269.85%（5.03% vs 1.36%）、天猫 +115.63%（2.76% vs 1.28%）、跳出率 -18.20%；A400 Pro 4K 京东 +106.69%（6.49% vs 3.14%），同步定位天猫 -31.25% 跳失痛点并推进抖音/专车分渠道迭代。',
      en: 'A810 Pro overhaul (user language + visual proof) vs. M800 Month-1: JD CVR +269.85% (5.03% vs 1.36%), Tmall +115.63% (2.76% vs 1.28%), bounce -18.20%; A400 Pro lifted JD +106.69% while isolating a -31.25% Tmall bounce gap to drive channel-specific iterations.',
    },
    agentPlaybook: {
      zh: '面向阶跃 Personal Agent：按流量来源（官网直访 / 社媒种草 / 科技社区）拆分「主张 → 点击 → 落地页转化 → 首次成功完成任务」漏斗，避免一套文案通吃所有触点，并用英语持续追踪海外头部 Agent 打法。',
      en: 'For StepFun Personal Agent: Split claim → click → landing-page CVR → first-task success by acquisition channel (direct, social, tech communities) instead of forcing one message everywhere, while tracking global AI agent launches.',
    },
    deliverables: [
      { zh: '落地页主张改版前后对照与分渠道转化/跳出归因复盘', en: 'Before/after landing-page CVR & bounce attribution audits' },
      { zh: '分平台/分人群首屏素材重排与首用漏斗迭代清单', en: 'Channel-split hero messaging & first-run funnel backlog' },
      { zh: '海内外 Personal Agent 上市打法与用户认知双周观察', en: 'Biweekly global vs. domestic Personal Agent GTM teardowns' },
    ],
    jdAlignment: {
      zh: '对应岗位要求 4：用落地页转化率、素材点击率与首用成功率验证说法有效性，并持续迭代。',
      en: 'Matches JD #4: Validating which claims work via LP CVR, CTR & first-run success, then iterating.',
    },
  },
];

export const CONVERSION_EXPERIMENTS: ConversionExperiment[] = [
  {
    id: 'a810-pro',
    index: '01',
    tabLabel: {
      zh: '实验 01 · A810 Pro',
      en: 'Test 01 · A810 Pro',
    },
    title: {
      zh: 'A810 Pro 详情页重构：放弃参数堆砌，转向「用户语言 + 卖点可视化」',
      en: 'A810 Pro PDP Overhaul: Replacing Spec Lists with User Language & Visual Proof',
    },
    periodLabel: {
      zh: '上新首月同周期对照 · A810 Pro（2025.8.18–9.17）vs M800（2024.2.27–3.28）',
      en: 'Month-1 Launch Benchmark · A810 Pro (Aug 18–Sep 17, 2025) vs. M800 (Feb 27–Mar 28, 2024)',
    },
    baselineLabel: { zh: 'M800 首月基线', en: 'M800 Mo. 1' },
    revisedLabel: { zh: 'A810 Pro 首月', en: 'A810 Pro Mo. 1' },
    headlineResult: {
      zh: '京东转化率 +269.85% · 天猫转化率 +115.63% · 天猫跳出率 -18.20%',
      en: 'JD CVR +269.85% · Tmall CVR +115.63% · Tmall Bounce -18.20%',
    },
    whatChanged: {
      zh: '将原本偏工程参数罗列的详情页结构，重构为普通车主 3 秒读懂的用户痛点语言，强化核心卖点可视化呈现与高端影像质感，让购买理由前置到首屏。',
      en: 'Replaced dense hardware spec tables with plain user-pain language, visual proof of core features, and elevated flagship art direction above the fold.',
    },
    rows: [
      {
        channel: { zh: '京东', en: 'JD.com' },
        metric: { zh: '商品转化率', en: 'Conversion Rate' },
        metricKind: 'cvr',
        unit: '%',
        baselineValue: 1.36,
        revisedValue: 5.03,
        statusNote: { zh: '转化率近 3.7 倍', en: '~3.7× baseline CVR' },
      },
      {
        channel: { zh: '京东', en: 'JD.com' },
        metric: { zh: '页面停留时长', en: 'Avg. Dwell Time' },
        metricKind: 'dwell_positive',
        unit: 's',
        baselineValue: 83.07,
        revisedValue: 72.63,
        statusNote: { zh: '决策耗时缩短', en: 'Faster decision path' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '商品转化率', en: 'Conversion Rate' },
        metricKind: 'cvr',
        unit: '%',
        baselineValue: 1.28,
        revisedValue: 2.76,
        statusNote: { zh: '转化率翻倍+', en: 'More than doubled' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '页面跳出率', en: 'Bounce Rate' },
        metricKind: 'bounce',
        unit: '%',
        baselineValue: 60.1,
        revisedValue: 49.16,
        statusNote: { zh: '首屏承接显著改善', en: 'Stronger above-fold hook' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '页面停留时长', en: 'Avg. Dwell Time' },
        metricKind: 'dwell_positive',
        unit: 's',
        baselineValue: 27.1,
        revisedValue: 19.52,
        statusNote: { zh: '更快看懂并下单', en: 'Shorter time-to-buy' },
      },
    ],
    diagnosis: {
      zh: '双平台转化率倍增的同时，天猫跳出率降低 18.20%、双端停留时长缩短 12.57%–27.97%——说明用户不是“看不懂划走”，而是“更快看懂核心差异并果断下单”。',
      en: 'Conversion more than doubled on both platforms while bounce dropped 18.20% and dwell time shrank 12.57%–27.97%—proving shoppers understood the value faster and converted with less hesitation.',
    },
    nextIteration: {
      zh: '将「用户语言 + 实拍可视化」固化为 70mai 详情页标准模板，同步反哺至 M800 线材/防尘网更新说明与双十一大促页。',
      en: 'Standardized the user-language + visual-proof architecture as the default PDP template and rolled updates back into M800 and Double-11 launch pages.',
    },
    agentTransfer: {
      zh: '迁移至阶跃 Personal Agent：官网与投放落地页不堆砌模型参数，而是用真实任务完成前后的可视化对照，缩短用户从「理解能干什么」到「点下首次试用」的犹豫时间。',
      en: 'For StepFun Personal Agent: Skip model benchmark walls on landing pages—lead with visual before/after task outcomes to shorten time-to-first-try.',
    },
  },
  {
    id: 'a400-pro',
    index: '02',
    tabLabel: {
      zh: '实验 02 · A400 Pro',
      en: 'Test 02 · A400 Pro',
    },
    title: {
      zh: 'A400 Pro 4K 年轻化改版：京东翻倍 vs 天猫负向波动的诚实归因',
      en: 'A400 Pro 4K Refresh: Honest Diagnosis of JD +107% Lift vs. Tmall -31% Dip',
    },
    periodLabel: {
      zh: '上新首月同周期对照 · A400 Pro 4K（2025.9.25–10.25）vs A510（2024.5.9–6.8）',
      en: 'Month-1 Launch Benchmark · A400 Pro 4K (Sep 25–Oct 25, 2025) vs. A510 (May 9–Jun 8, 2024)',
    },
    baselineLabel: { zh: 'A510 首月基线', en: 'A510 Mo. 1' },
    revisedLabel: { zh: 'A400 Pro 首月', en: 'A400 Pro Mo. 1' },
    headlineResult: {
      zh: '京东转化率 +106.69%（6.49%）· 天猫转化率 -31.25%（跳出率 +13.02%）',
      en: 'JD CVR +106.69% (6.49%) · Tmall CVR -31.25% (Bounce +13.02%)',
    },
    whatChanged: {
      zh: '告别 A510 的传统参数罗列，采用黑橙年轻化配色与「4K 魔方 昼夜出彩」视觉心智，补充车牌实拍清晰素材、系列安装视频及 30 位“寻找方块”新品体验官内容。',
      en: 'Shifted from A510’s traditional spec layout to a bold black-orange youth identity ("4K Cube"), clear license-plate road tests, install videos, and 30 early-tester stories.',
    },
    rows: [
      {
        channel: { zh: '京东', en: 'JD.com' },
        metric: { zh: '商品转化率', en: 'Conversion Rate' },
        metricKind: 'cvr',
        unit: '%',
        baselineValue: 3.14,
        revisedValue: 6.49,
        statusNote: { zh: '高意向场转化翻倍', en: 'Doubled in high-intent search' },
      },
      {
        channel: { zh: '京东', en: 'JD.com' },
        metric: { zh: '页面停留时长', en: 'Avg. Dwell Time' },
        metricKind: 'dwell_positive',
        unit: 's',
        baselineValue: 72.38,
        revisedValue: 58.46,
        statusNote: { zh: '卖点直给提速决策', en: 'Faster decision conversion' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '商品转化率', en: 'Conversion Rate' },
        metricKind: 'cvr',
        unit: '%',
        baselineValue: 1.6,
        revisedValue: 1.1,
        statusNote: { zh: '负向信号 · 需分流调整', en: 'Negative · requires split test' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '页面跳出率', en: 'Bounce Rate' },
        metricKind: 'bounce',
        unit: '%',
        baselineValue: 67.42,
        revisedValue: 76.2,
        statusNote: { zh: '泛流量首屏流失偏高', en: 'Elevated cold-traffic bounce' },
      },
      {
        channel: { zh: '天猫', en: 'Tmall' },
        metric: { zh: '页面停留时长', en: 'Avg. Dwell Time' },
        metricKind: 'dwell_negative',
        unit: 's',
        baselineValue: 21.1,
        revisedValue: 13.18,
        statusNote: { zh: '首屏未承接即离开', en: 'Early exit before proof' },
      },
    ],
    diagnosis: {
      zh: '同一套高风格化页面在京东（高意向搜索、看重 4K 实拍与装机效率）实现 6.49% 高转化，但在天猫（泛浏览比价场）首屏跳出率升至 76.20%——证明没有“一套素材打天下”，不同流量心智需要独立的首屏信息顺序。',
      en: 'The exact same stylized page hit 6.49% CVR on JD (high-intent spec shoppers) yet saw 76.20% bounce on Tmall (cold comparison browsers)—proving one narrative cannot fit every acquisition mindset.',
    },
    nextIteration: {
      zh: '保留京东版实拍与参数强节奏；针对天猫与抖音分别重构首屏卖点顺序（如抖音定制款 M310X-3K 改用「画质 → 小巧一机两用 → 无锂电池安全」三步速决结构），并强化专车页品牌信任背书降低跳失。',
      en: 'Kept the high-density visual proof for JD while rebuilding first-screen order for Tmall and Douyin (e.g., M310X-3K 3-step impulse structure + trust-proof modules for cold traffic).',
    },
    agentTransfer: {
      zh: '迁移至阶跃 Personal Agent：科技社区冷启动流量看重「能力边界与真实录屏」，大众社媒信息流流量更需要「3 秒看懂替我省掉什么麻烦」——必须分渠道做落地页 A/B 对照而非一稿通发。',
      en: 'For StepFun Personal Agent: Tech-community visitors want real screen recordings and reliability limits, while broad social traffic needs a 3-second pain hook—demanding channel-split landing pages.',
    },
  },
];

export const CHANNEL_ITERATIONS: ChannelIterationNote[] = [
  {
    id: 'douyin-m310x',
    sku: { zh: '抖音定制款 M310X-3K', en: 'Douyin SKU · M310X-3K' },
    channel: { zh: '兴趣电商 · 短路径冲动决策', en: 'Interest E-Commerce · Fast Impulse' },
    action: {
      zh: '采用黑橙高对比视觉与简短用户语言，重排卖点优先级为「画质升级 → 一机两用小巧 → 无锂电池安全」，压缩理解链路。',
      en: 'Reordered copy for short-video impulse buyers: Image Upgrade → Dual-Use Compact Form → Battery-Free Safety.',
    },
    proof: { zh: '按短视频兴趣流量重构卖点顺序', en: 'Channel-native hook sequencing' },
  },
  {
    id: 'n400-n500',
    sku: { zh: '专车专用 N400 / N500', en: 'Custom-Fit · N400 / N500' },
    channel: { zh: '20+ 车型专用适配 · 信任背书', en: '20+ Car Models · Trust Modules' },
    action: {
      zh: '面向 20+ 款不同车型定制专车页面，并前置量化品牌信任背书（全球激活用户 11,724,408 位、175+ 国家/地区、148 项专利、STARVIS 授权与红点/iF 奖）。',
      en: 'Tailored pages across 20+ vehicle models and added hard trust proof (11,724,408 global active users, 175+ countries, 148 patents, STARVIS & Red Dot/iF awards).',
    },
    proof: { zh: '用硬背书打消高客单下单疑虑', en: 'Eliminates high-ticket trust friction' },
  },
  {
    id: 'm800-d11',
    sku: { zh: 'M800 持续迭代 & 双十一前置', en: 'M800 Iteration & Double-11 Prep' },
    channel: { zh: '上市后反馈闭环 · 大促承接', en: 'Post-Launch Feedback & Promo' },
    action: {
      zh: '依据 M800 上市后用户反馈及时更新 KV、弯头线材与防尘网变更说明；9 月提前定稿双十一红底立减 15% 预售视觉体系。',
      en: 'Updated M800 pages post-launch for cable & dust-mesh revisions to prevent expectation gaps; pre-built high-contrast Double-11 presale assets in September.',
    },
    proof: { zh: '上市不是终点，持续随反馈校准页面', en: 'Continuous post-launch page calibration' },
  },
];

export const CONVERSION_SOURCE_SLIDES: ConversionSourceSlide[] = [
  {
    id: 'slide-a810-data',
    num: '01',
    experimentId: 'a810-pro',
    title: {
      zh: 'A810 Pro 上新首月数据复盘 & 双十一筹备',
      en: 'A810 Pro Month-1 Conversion Audit & Double-11 Prep',
    },
    caption: {
      zh: '原始复盘页：天猫转化率 +115.63%、跳出率 -18.20%、停留 -27.97%；京东转化率 +269.85%、停留 -12.57%，及双十一前置红底预售方案。',
      en: 'Original deck slide: Tmall CVR +115.63%, bounce -18.20%, dwell -27.97%; JD CVR +269.85%, dwell -12.57%, plus Double-11 presale visuals.',
    },
    image: assetUrl('/assets/opt/conversion-source-p2.webp'),
    imageAlt: {
      zh: 'A810 Pro 上新首月天猫京东转化率对照表与双十一视觉原始素材页',
      en: 'Original slide showing A810 Pro Month-1 Tmall & JD conversion table and Double-11 visuals',
    },
  },
  {
    id: 'slide-a400-visual',
    num: '02',
    experimentId: 'a400-pro',
    title: {
      zh: 'A400 Pro 视觉改版前后对照（以前 A510 vs 现在 A400 Pro）',
      en: 'A400 Pro Visual Overhaul Before vs. After (A510 vs. A400 Pro)',
    },
    caption: {
      zh: '原始复盘页：黑橙年轻化视觉、车牌清晰路测素材、30 位“寻找方块”新品体验官宣发，以及「以前 vs 现在」详情页长图结构对比。',
      en: 'Original deck slide: Black-orange youth identity, license-plate road tests, 30 early-tester campaign, and side-by-side PDP before/after layout.',
    },
    image: assetUrl('/assets/opt/conversion-source-p1.webp'),
    imageAlt: {
      zh: 'A400 Pro 与 A510 详情页改版前后视觉对比及早期转化数据原始素材页',
      en: 'Original slide comparing A510 before and A400 Pro after PDP visuals and early conversion data',
    },
  },
  {
    id: 'slide-a400-n500',
    num: '03',
    experimentId: 'a400-pro',
    title: {
      zh: 'A400 Pro 首月双端数据复盘 & 专车专用 N400/N500',
      en: 'A400 Pro Month-1 Dual-Platform Data & Custom-Fit N400/N500',
    },
    caption: {
      zh: '原始复盘页：京东转化率 6.49%（+106.69%）vs 天猫 1.10%（-31.25% / 跳出 76.20%）完整对照表，以及 20+ 车型专用适配与 1,172 万全球激活用户背书页。',
      en: 'Original deck slide: Full JD 6.49% (+106.69%) vs. Tmall 1.10% (-31.25%) comparison table plus 20+ custom vehicle pages and 11.72M global users trust proof.',
    },
    image: assetUrl('/assets/opt/conversion-source-p4.webp'),
    imageAlt: {
      zh: 'A400 Pro 对比 A510 完整转化率数据表及 N400 N500 专车专用页面原始素材页',
      en: 'Original slide showing full A400 Pro vs A510 conversion table and N400/N500 custom-fit pages',
    },
  },
  {
    id: 'slide-douyin-m310x',
    num: '04',
    experimentId: 'a400-pro',
    title: {
      zh: '抖音定制款 M310X-3K 兴趣电商视觉与卖点重排',
      en: 'Douyin Custom SKU M310X-3K Interest-Commerce Page',
    },
    caption: {
      zh: '原始复盘页：面向抖音兴趣电商模式重排核心卖点顺序（画质升级 → 一机两用小巧 → 无锂电池安全），配合黑橙动感视觉加速下单决策。',
      en: 'Original deck slide: Reordered hook hierarchy and black-orange visuals tailored for Douyin impulse shoppers.',
    },
    image: assetUrl('/assets/opt/conversion-source-p3.webp'),
    imageAlt: {
      zh: '抖音定制款 M310X-3K 视觉改版与卖点排序原始素材页',
      en: 'Original slide showing Douyin custom SKU M310X-3K visual layout and benefit order',
    },
  },
];


export const ORIGINAL_ARCHIVE_DIRS: ArchiveDirectoryGroup[] = [
  {
    id: 'gtm-planning',
    num: '01',
    title: { zh: 'GTM 与新品策划原档', en: 'GTM & Launch Playbooks' },
    countLabel: { zh: '11 款 S 级新品 · 完整策划与复盘', en: '11 S-Tier SKUs · Full GTM Decks' },
    summary: {
      zh: '包含小米智能门铃 4/4 Pro、室外摄像机 BW500、米家宠物饮水机 2 / 喂食器 2 可视版及 70mai A810 原始策划与排期拆解。',
      en: 'Full launch decks and schedules covering Xiaomi Doorbell 4/4 Pro, BW500, Mijia Pet Duo, and 70mai A810.',
    },
    links: [
      { label: { zh: '产品策划与 GTM 专题页', en: 'Product Planning & GTM' }, href: ORIGINAL_URLS.productPlanning },
      { label: { zh: '年度品牌策略与三端定位', en: 'Annual Brand Strategy' }, href: ORIGINAL_URLS.marketingStrategy },
    ],
  },
  {
    id: 'visual-pdp',
    num: '02',
    title: { zh: '视觉详情与官网建设原档', en: 'Product Visuals & Brand Web' },
    countLabel: { zh: '12 套详情页 · 品牌官网与 4K 平台', en: '12 PDPs · Brand Site & 4K Hub' },
    summary: {
      zh: '高清浏览小米/米家/70mai 电商详情长图、双语详情视觉、70mai 国内官网重构与首个 4K 实拍影像平台。',
      en: 'High-res e-commerce PDPs, bilingual product pages, 70mai China website rebuild, and the 4K imaging hub.',
    },
    links: [
      { label: { zh: '电商详情与核心主视觉', en: 'E-Commerce & Hero Visuals' }, href: ORIGINAL_URLS.productDetails },
      { label: { zh: '70mai 品牌官网与 4K 平台', en: '70mai Website & 4K Hub' }, href: ORIGINAL_URLS.brandWebsite },
    ],
  },
  {
    id: 'campaigns-video',
    num: '03',
    title: { zh: '联合宣发、IP 与影视成片原档', en: 'Campaigns, IP & Commercial Reels' },
    countLabel: { zh: '6,000 万+ 联宣 · MaiX IP · 16+ 条成片', en: '60M+ Reach · MaiX IP · 16+ Films' },
    summary: {
      zh: '涵盖《南疆行》《云南色彩之旅》影像联合战役、MaiX 品牌 IP 全案，以及顺丰同城/德业/70mai 等 4A 与科技产品视频成片。',
      en: 'Nanjiang & Yunnan co-branded campaigns, MaiX brand IP ecosystem, and commercial TVCs for SF Express, Deye, and 70mai.',
    },
    links: [
      { label: { zh: '影像联合宣发专题页', en: 'Co-Branded Campaigns' }, href: ORIGINAL_URLS.jointPromotion },
      { label: { zh: 'MaiX 品牌 IP 营销页', en: 'MaiX IP Marketing' }, href: ORIGINAL_URLS.ipMarketing },
      { label: { zh: '产品长视频与 4A TVC 页', en: 'Product Videos & 4A TVCs' }, href: ORIGINAL_URLS.videoTvc },
    ],
  },
];
