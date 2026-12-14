import { useState } from 'react';
import type { Lang } from '../../types/portfolio';
import { calculatePetBundle, t } from '../../utils/pmmCalculators';
import { AgentTransferBar, ProtoBriefStrip } from './ProtoBriefStrip';

interface BundleVisualProtoProps {
  lang: Lang;
}

type CameraViewMode = 'mijia' | 'rival';

const BUNDLE_CATALOG = [
  {
    id: 'feeder',
    price: 399,
    title: { zh: '米家智能宠物喂食器 2 可视版', en: 'Mijia Smart Pet Feeder 2 Visual' },
    role: { zh: '核心主品 · 俯拍碗底 0 死角', en: 'Anchor SKU · Top-down zero-blind-spot cam' },
  },
  {
    id: 'fountain',
    price: 129,
    title: { zh: '米家智能宠物饮水机 2', en: 'Mijia Smart Pet Fountain 2' },
    role: { zh: '高频互补 · 水粮一体安心托管', en: 'Core Pair · Unified feeding & hydration' },
  },
  {
    id: 'camera',
    price: 149,
    title: { zh: '米家智能家居看护摄像机', en: 'Mijia Smart Indoor Pet Camera' },
    role: { zh: '全景补位 · 客厅全局动态追踪', en: 'Full Stack · Living-room wide monitoring' },
  },
] as const;

const FEEDER_TIMELINE = [
  {
    phase: 'M1 · 首月',
    phaseEn: 'M1 · Pre-CNY',
    title: { zh: '碗上黄金 ID 成型', en: 'Golden-Eye ID Locked' },
    detail: {
      zh: '放弃同质化侧置镜头，敲定食盆正上方俯拍视觉主张与 3D 结构展示方案。',
      en: 'Rejected side-mounted cams; locked the overhead bowl-center visual narrative.',
    },
  },
  {
    phase: 'M2 · 次月',
    phaseEn: 'M2 · CNY Freeze',
    title: { zh: '跨春节供应链守线', en: 'Spring Festival Supply Hold' },
    detail: {
      zh: '针对春节假期工厂停摆，前置锁定包材打样与渲染交付排期，消除节后断档。',
      en: 'Pre-booked packaging proofs and 3D assets ahead of the factory holiday freeze.',
    },
  },
  {
    phase: 'M3 · 末月',
    phaseEn: 'M3 · Pre-Launch',
    title: { zh: '水粮全家桶资材出样', en: 'Bundle Collateral Ready' },
    detail: {
      zh: '同步交付“科学膳食水粮套装”首发主视觉、详情页对比图与测评样机寄送。',
      en: 'Shipped unified feeding + hydration bundle KVs, comparison graphics, and review units.',
    },
  },
  {
    phase: 'LAUNCH',
    phaseEn: 'LAUNCH',
    title: { zh: '真可视口碑引爆', en: 'Visual Proof Launch' },
    detail: {
      zh: '聚焦“远程看清碗底余粮”单一钩子，联动萌宠垂类实拍对比击穿同质竞争。',
      en: 'Anchored creator demos on real bowl-level footage to stand out in a crowded category.',
    },
  },
];

export function BundleVisualProto({ lang }: BundleVisualProtoProps) {
  const [cameraMode, setCameraMode] = useState<CameraViewMode>('mijia');
  const [selectedMap, setSelectedMap] = useState<Record<string, boolean>>({
    feeder: true,
    fountain: true,
    camera: false,
  });

  const bundle = calculatePetBundle(
    BUNDLE_CATALOG.map((item) => ({
      id: item.id,
      price: item.price,
      selected: Boolean(selectedMap[item.id]),
    })),
    399,
  );

  const toggleItem = (id: string) => {
    setSelectedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const activeCount = Object.values(next).filter(Boolean).length;
      if (activeCount === 0) return prev;
      return next;
    });
  };

  const tierInsight: Record<typeof bundle.tierKey, { zh: string; en: string }> = {
    single: {
      zh: '单品选购态：聚焦「俯拍碗底 0 死角」单一痛点建立信任，适合首次尝鲜用户。',
      en: 'Single-SKU entry: Anchors trust on the zero-blind-spot overhead camera for first-time buyers.',
    },
    duo: {
      zh: '水粮双品套餐态（模拟 10% 套装让利）：直击“出门既怕没粮又怕缺水”的完整刚需，将单品比价转化为一站式托管方案。',
      en: 'Feeding + Hydration Duo (10% simulated bundle): Reframes single-item price shopping into one complete away-from-home care setup.',
    },
    stack: {
      zh: '全屋安防托管态（模拟 15% 组合让利）：叠加全局看护镜头，用生态联动体验拉高客单值并显著缩短跨品决策周期。',
      en: 'Full Care Stack (15% simulated bundle): Adds wide-room monitoring to maximize basket value and ecosystem lock-in.',
    },
  };

  return (
    <div
      role="tabpanel"
      id="panel-bundle"
      aria-labelledby="tab-bundle"
      className="space-y-6"
    >
      <div className="border-b border-[#E6EDF6] pb-5">
        <p className="font-mono text-xs font-semibold text-[#1449B8]">
          {lang === 'zh'
            ? '源自米家智能宠物喂食器 2 可视版 · 视觉差异化与生态联购实战'
            : 'GROUNDED IN MIJIA SMART PET FEEDER 2 VISUAL · VISUAL USP & BUNDLE GTM'}
        </p>
        <h3 className="mt-1 text-lg font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-xl">
          {lang === 'zh'
            ? '「黄金眼俯拍」盲区对比与多爆品套餐打包测算'
            : 'Overhead Camera Blind-Spot Comparator & Multi-SKU Bundle Model'}
        </h3>
      </div>

      <ProtoBriefStrip
        lang={lang}
        columns={[
          {
            label: { zh: '01 · 项目背景', en: '01 · Context' },
            title: { zh: '从“听响投喂”到“真可视安心”', en: 'From Timed Dispensing to Visual Peace' },
            body: {
              zh: '经典版上市满两年，养宠人出差最核心的焦虑已变为“看清碗里到底有没有出粮、剩多少粮”。',
              en: 'Two years after the classic feeder, traveling pet owners wanted real proof of food remaining in the bowl.',
            },
          },
          {
            label: { zh: '02 · 红海难点', en: '02 · Challenge' },
            title: { zh: '同质化内卷与 3 个月跨春节冲刺', en: 'Look-Alike Rivals & 3-Month CNY Freeze' },
            body: {
              zh: '低画质可视喂食器遍地开花，且立项到上市仅 3 个月并横跨春节供应链停摆，极易沦为参数混战。',
              en: 'Crowded low-res visual feeders plus a brutal 3-month timeline spanning the Spring Festival factory freeze.',
            },
          },
          {
            label: { zh: '03 · 突围方案', en: '03 · Resolution' },
            title: { zh: '碗上黄金俯拍 + 水粮矩阵打包', en: 'Top-Down Bowl Cam + Ecosystem Bundle' },
            body: {
              zh: '直击竞品侧装镜头易遮挡的硬伤，提炼「俯拍碗底 0 死角」记忆点，并联手饮水机 2 推出水粮套装。',
              en: 'Contrasted rival side-camera occlusion against zero-blind-spot top-down bowl visibility and bundled with Fountain 2 to simplify buying.',
            },
          },
        ]}
      />

      {/* Interactive Dual Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Module A: Camera Viewpoint Visual Comparator (Light Architectural Blueprint) */}
        <div className="flex flex-col justify-between rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 lg:col-span-6">
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold text-[#12151C]">
                  {lang === 'zh' ? '差异化卖点可视化 · 镜头视角对比' : 'Differentiation Visual · Camera FOV'}
                </p>
                <p className="mt-0.5 text-[11px] text-[#7D889B]">
                  {lang === 'zh'
                    ? '点击切换查看为何“镜头位置”决定了用户的核心安心感'
                    : 'Toggle to inspect why camera placement solves the core buyer anxiety'}
                </p>
              </div>
              <div
                role="group"
                aria-label={lang === 'zh' ? '切换镜头视角对比模式' : 'Toggle camera viewpoint comparison'}
                className="inline-flex self-start rounded-full border border-[#DCE6F5] bg-white p-1 sm:self-auto"
              >
                <button
                  type="button"
                  aria-pressed={cameraMode === 'rival'}
                  onClick={() => setCameraMode('rival')}
                  className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    cameraMode === 'rival'
                      ? 'bg-[#12151C] text-white'
                      : 'text-[#525D70] hover:text-[#12151C]'
                  }`}
                >
                  {lang === 'zh' ? '竞品侧置镜头' : 'Rival Side Cam'}
                </button>
                <button
                  type="button"
                  aria-pressed={cameraMode === 'mijia'}
                  onClick={() => setCameraMode('mijia')}
                  className={`min-h-8 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors ${
                    cameraMode === 'mijia'
                      ? 'bg-[#1449B8] text-white'
                      : 'text-[#525D70] hover:text-[#12151C]'
                  }`}
                >
                  {lang === 'zh' ? '米家碗上俯拍' : 'Mijia Top-Down'}
                </button>
              </div>
            </div>

            {/* Light Architectural Drafting Blueprint SVG */}
            <div className="mt-4 overflow-hidden rounded-[18px] border border-[#DCE6F5] bg-white p-4">
              <svg
                viewBox="0 0 360 192"
                role="img"
                aria-label={
                  cameraMode === 'mijia'
                    ? lang === 'zh'
                      ? '米家喂食器正视图：摄像头位于食盆正中央上方，对称覆盖 100% 食盆区域'
                      : 'Mijia feeder front view: lens centered directly above the food bowl with 100% symmetric coverage'
                    : lang === 'zh'
                      ? '竞品喂食器正视图：摄像头偏置在侧面下方，导致食盆另一侧形成明显视野盲区'
                      : 'Rival feeder front view: lens offset to the left side, creating a clear blind spot across the opposite side of the bowl'
                }
                className="h-44 w-full"
              >
                <text
                  x="12"
                  y="18"
                  fontSize="9"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fill="#7D889B"
                >
                  {lang === 'zh' ? '正视图 · FRONT VIEW' : 'FRONT ELEVATION'}
                </text>

                {/* Center Symmetry Axis */}
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="176"
                  stroke={cameraMode === 'mijia' ? '#1449B8' : '#DCE6F5'}
                  strokeOpacity={cameraMode === 'mijia' ? '0.45' : '1'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Ground Baseline */}
                <line x1="28" y1="164" x2="332" y2="164" stroke="#C8D8EE" strokeWidth="1.5" />

                {/* Feeder Upper Body */}
                <rect
                  x="114"
                  y="20"
                  width="132"
                  height="100"
                  rx="14"
                  fill="#F7FAFF"
                  stroke="#12151C"
                  strokeWidth="1.4"
                />
                <line x1="115" y1="31" x2="245" y2="31" stroke="#DCE6F5" strokeWidth="1.25" />

                {/* Recessed Lower Dispensing Alcove */}
                <path
                  d="M126 120 L126 95 Q126 86 135 86 L225 86 Q234 86 234 95 L234 120"
                  fill="#EDF3FC"
                  stroke="#7D889B"
                  strokeWidth="1.25"
                />

                {/* Food Bowl Base Tray */}
                <path
                  d="M96 125 Q96 117 108 117 L252 117 Q264 117 264 125 L270 156 Q270 164 258 164 L102 164 Q90 164 90 156 Z"
                  fill="#F7FAFF"
                  stroke="#12151C"
                  strokeWidth="1.4"
                />

                {/* Inner Stainless Steel Bowl Basin */}
                <rect
                  x="108"
                  y="123"
                  width="144"
                  height="26"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#7D889B"
                  strokeWidth="1.2"
                />
                <path
                  d="M124 143 Q152 132 180 137 Q208 132 236 143"
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />

                {cameraMode === 'mijia' ? (
                  <>
                    <rect
                      x="166"
                      y="88"
                      width="28"
                      height="13"
                      rx="6.5"
                      fill="#12151C"
                      stroke="#1449B8"
                      strokeWidth="1"
                    />
                    <circle cx="180" cy="94.5" r="4.2" fill="#1449B8" />
                    <circle cx="180" cy="94.5" r="1.6" fill="#FFFFFF" />

                    <polygon
                      points="180,99 88,160 272,160"
                      fill="#1449B8"
                      fillOpacity="0.12"
                      stroke="#1449B8"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    <line x1="196" y1="94" x2="256" y2="70" stroke="#1449B8" strokeWidth="1" />
                    <text x="260" y="73" fontSize="10" fontWeight="700" fill="#1449B8">
                      {lang === 'zh' ? '食盆正中央镜头' : 'Bowl-Center Lens'}
                    </text>

                    <text
                      x="180"
                      y="139"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fill="#1449B8"
                    >
                      {lang === 'zh' ? '对称俯瞰 · 食盆 100% 全覆盖' : 'Symmetric View · 100% Bowl'}
                    </text>
                  </>
                ) : (
                  <>
                    <rect
                      x="166"
                      y="90"
                      width="28"
                      height="16"
                      rx="3"
                      fill="#E6EDF6"
                      stroke="#7D889B"
                      strokeWidth="1"
                    />

                    <rect
                      x="128"
                      y="89"
                      width="22"
                      height="12"
                      rx="6"
                      fill="#12151C"
                      stroke="#DC2626"
                      strokeWidth="1"
                    />
                    <circle cx="136" cy="95" r="4" fill="#DC2626" />
                    <circle cx="136" cy="95" r="1.4" fill="#FFFFFF" />

                    <polygon
                      points="136,99 44,158 198,154"
                      fill="#DC2626"
                      fillOpacity="0.1"
                      stroke="#DC2626"
                      strokeWidth="1.35"
                      strokeDasharray="4 3"
                    />

                    <rect
                      x="192"
                      y="124"
                      width="58"
                      height="24"
                      rx="8"
                      fill="#FEE2E2"
                      fillOpacity="0.85"
                      stroke="#DC2626"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="221"
                      y="139"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="700"
                      fill="#B91C1C"
                    >
                      {lang === 'zh' ? '右侧盲区' : 'Blind Spot'}
                    </text>

                    <line x1="126" y1="95" x2="88" y2="70" stroke="#DC2626" strokeWidth="1" />
                    <text x="16" y="73" fontSize="10" fontWeight="700" fill="#B91C1C">
                      {lang === 'zh' ? '侧面偏置镜头' : 'Side-Offset Lens'}
                    </text>
                  </>
                )}

                <text x="180" y="60" textAnchor="middle" fontSize="10" fill="#525D70">
                  {lang === 'zh' ? '主机储粮舱' : 'Feeder Body'}
                </text>
                <text x="180" y="180" textAnchor="middle" fontSize="10" fill="#525D70">
                  {lang === 'zh' ? '正视图 · 不锈钢食盆区' : 'Front View · Stainless Bowl'}
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 border-t border-[#E6EDF6] pt-4">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-bold text-[#12151C]">
                {cameraMode === 'mijia'
                  ? lang === 'zh'
                    ? '米家正中碗上主摄 · 俯拍碗底 0 死角'
                    : 'Mijia Centered Lens · Zero Bowl Blind Spot'
                  : lang === 'zh'
                    ? '常见竞品侧置镜头 · 偏离中轴导致一侧盲区'
                    : 'Rival Side-Offset Lens · Off-Axis Occlusion'}
              </span>
              <span
                className={`font-mono font-bold tabular-nums ${
                  cameraMode === 'mijia' ? 'text-[#1449B8]' : 'text-rose-600'
                }`}
              >
                {cameraMode === 'mijia' ? '100%' : '42%'}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE6F5]">
              <div
                className={`h-full transition-all duration-220 ${
                  cameraMode === 'mijia' ? 'bg-[#1449B8]' : 'bg-rose-600'
                }`}
                style={{ width: cameraMode === 'mijia' ? '100%' : '42%' }}
              />
            </div>
            <p className="mt-2.5 text-xs leading-[1.7] text-[#525D70]">
              {cameraMode === 'mijia'
                ? lang === 'zh'
                  ? '摄像头位于正视图食盆正中央上方，对称广角均匀覆盖整个不锈钢食碗与宠物正脸，让“远程看清出粮与余粮”成为 3 秒看懂的单一购买理由。'
                  : 'Positioned dead-center above the food bowl in front elevation, symmetrically covering the entire bowl and pet face for instant 3-second clarity.'
                : lang === 'zh'
                  ? '摄像头偏置在机身下缘侧面，视野斜向偏移，宠物进食时易遮挡且食盆另一侧形成明显视野盲区，导致“看清余粮”的刚需体验打折。'
                  : 'Mounted off-center on the lower side edge, skewing the camera cone diagonally so one side of the bowl falls into a blind spot whenever a pet approaches.'}
            </p>
          </div>
        </div>

        {/* Module B: Multi-SKU Bundle Valuation Calculator */}
        <div className="flex flex-col justify-between rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 lg:col-span-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-[#12151C]">
                {lang === 'zh'
                  ? '多爆品矩阵套餐打包测算器'
                  : 'Multi-SKU Smart Pet Bundle Calculator'}
              </p>
              <span className="font-mono text-[11px] text-[#7D889B]">
                {lang === 'zh' ? '脱敏模拟推演' : 'Simulated Model'}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-[#7D889B]">
              {lang === 'zh'
                ? '勾选组合 SKU（2 件模拟 10% 套装折扣，3 件模拟 15% 组合折扣），观察客单与决策价值变化'
                : 'Toggle items (2 items = 10% simulated bundle, 3 items = 15%) to inspect basket value'}
            </p>

            <div className="mt-4 space-y-2.5">
              {BUNDLE_CATALOG.map((item) => {
                const checked = Boolean(selectedMap[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-4 py-3 transition-all duration-200 ${
                      checked
                        ? 'border-[#1449B8] bg-white shadow-xs'
                        : 'border-[#E6EDF6] bg-white/60 hover:border-[#C8D8EE] hover:bg-white'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-0.5 h-4 w-4 accent-[#1449B8]"
                      />
                      <span>
                        <span className="block text-sm font-bold text-[#12151C]">
                          {t(item.title, lang)}
                        </span>
                        <span className="block text-[11px] text-[#525D70]">
                          {t(item.role, lang)}
                        </span>
                      </span>
                    </span>
                    <span className="font-mono text-sm font-bold text-[#1449B8] tabular-nums shrink-0">
                      ¥{item.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-[18px] border border-[#DCE6F5] bg-white p-4.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] font-semibold text-[#7D889B]">
                  {lang === 'zh'
                    ? `已选 ${bundle.selectedCount} 件 · 模拟套装到手价`
                    : `${bundle.selectedCount} Selected · Simulated Bundle Price`}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold text-[#1449B8] tabular-nums">
                    ¥{bundle.bundlePrice}
                  </span>
                  {bundle.savings > 0 && (
                    <span className="font-mono text-sm text-[#7D889B] line-through tabular-nums">
                      ¥{bundle.originalTotal}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-right">
                <div>
                  <p className="text-[11px] text-[#7D889B]">
                    {lang === 'zh' ? '套装立省' : 'Savings'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#D4830A] tabular-nums">
                    {bundle.savings > 0
                      ? `¥${bundle.savings} (-${Math.round(bundle.discountRate * 100)}%)`
                      : '¥0'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#7D889B]">
                    {lang === 'zh' ? '客单价提升' : 'AOV Lift'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-bold text-[#1449B8] tabular-nums">
                    {bundle.aovMultiple.toFixed(2)}×
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-[#E6EDF6] pt-3 text-xs leading-[1.7] text-[#525D70]">
              {t(tierInsight[bundle.tierKey], lang)}
            </p>
          </div>
        </div>
      </div>

      {/* 4-Stage 3-Month Timeline */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6] sm:grid-cols-2 lg:grid-cols-4">
        {FEEDER_TIMELINE.map((step) => (
          <div key={step.phase} className="bg-[#F7FAFF] p-4.5">
            <p className="font-mono text-[11px] font-bold text-[#D4830A]">
              {lang === 'zh' ? step.phase : step.phaseEn}
            </p>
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
          zh: '用“一图看懂的结构差异 + 场景化打包”破解大模型产品同质化竞争',
          en: 'Beat LLM Product Commoditization with One Visual Proof Point + Scenario Packaging',
        }}
        detail={{
          zh: '面对市面上同质化的大模型参数宣传，用可对比的真实任务场景（如海螺成片一致性、MiniMax Agent 代码交付）直观击穿竞品痛点，并将多模态与 API 能力打包成清晰的 Token Plan / 订阅组合，缩短用户的付费犹豫期。',
          en: 'Instead of repeating generic AI buzzwords, anchor differentiation on one visual before/after workflow proof and package multimodal + API capabilities into an effortless Token Plan / subscription tier.',
        }}
      />
    </div>
  );
}
