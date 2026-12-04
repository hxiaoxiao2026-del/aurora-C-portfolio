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
    role: { zh: '核心主品 · 碗上黄金俯拍 0 盲区', en: 'Anchor SKU · Top-down zero-blind-spot cam' },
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
      // Prevent unchecking all items so the model always stays meaningful
      const activeCount = Object.values(next).filter(Boolean).length;
      if (activeCount === 0) return prev;
      return next;
    });
  };

  const tierInsight: Record<typeof bundle.tierKey, { zh: string; en: string }> = {
    single: {
      zh: '单品选购态：聚焦「碗上俯拍 0 盲区」单一痛点建立信任，适合首次尝鲜用户。',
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
      <div className="border-b border-white/10 pb-5">
        <p className="text-xs font-medium text-blue-400">
          {lang === 'zh'
            ? '源自米家智能宠物喂食器 2 可视版 · 视觉差异化与生态联购实战'
            : 'Grounded in Mijia Smart Pet Feeder 2 Visual · Visual USP & Bundle GTM'}
        </p>
        <h3 className="mt-1 text-lg font-semibold text-white">
          {lang === 'zh'
            ? '「黄金眼俯拍」盲区对比与多爆品套餐打包测算'
            : 'Overhead Camera Blind-Spot Comparator & Multi-SKU Bundle Model'}
        </h3>
      </div>

      {/* 3-Column Context / Challenge / Solution Brief */}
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
              zh: '直击竞品侧装镜头易遮挡的硬伤，提炼“0° 盲区俯拍碗底”记忆点，并联手饮水机 2 推出水粮套装。',
              en: 'Contrasted rival side-camera occlusion against top-down visibility and bundled with Fountain 2 to simplify buying.',
            },
          },
        ]}
      />

      {/* Interactive Dual Workspace: Left = Optical FOV Comparator, Right = Multi-SKU Bundle Calculator */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Module A: Camera Viewpoint Visual Comparator */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141418] p-5 lg:col-span-6">
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-white">
                  {lang === 'zh' ? '差异化卖点可视化 · 镜头视角对比' : 'Differentiation Visual · Camera FOV'}
                </p>
                <p className="mt-0.5 text-[11px] text-zinc-400">
                  {lang === 'zh'
                    ? '点击切换查看为何“镜头位置”决定了用户的核心安心感'
                    : 'Toggle to inspect why camera placement solves the core buyer anxiety'}
                </p>
              </div>
              <div
                role="group"
                aria-label={lang === 'zh' ? '切换镜头视角对比模式' : 'Toggle camera viewpoint comparison'}
                className="inline-flex self-start rounded-lg border border-white/10 bg-[#0C0C0F] p-1 sm:self-auto"
              >
                <button
                  type="button"
                  aria-pressed={cameraMode === 'rival'}
                  onClick={() => setCameraMode('rival')}
                  className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    cameraMode === 'rival'
                      ? 'bg-white text-zinc-950'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {lang === 'zh' ? '竞品侧置镜头' : 'Rival Side Cam'}
                </button>
                <button
                  type="button"
                  aria-pressed={cameraMode === 'mijia'}
                  onClick={() => setCameraMode('mijia')}
                  className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    cameraMode === 'mijia'
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {lang === 'zh' ? '米家碗上俯拍' : 'Mijia Top-Down'}
                </button>
              </div>
            </div>

            {/* Clean Architectural CAD SVG Front-View Schematic (Dark Obsidian Blueprint) */}
            <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0B0B0E] p-4">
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
                {/* Architectural View Tag */}
                <text
                  x="12"
                  y="18"
                  fontSize="9"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fill="#71717A"
                >
                  {lang === 'zh' ? '正视图 · FRONT VIEW' : 'FRONT ELEVATION'}
                </text>

                {/* Subtle Vertical Center Symmetry Axis */}
                <line
                  x1="180"
                  y1="10"
                  x2="180"
                  y2="176"
                  stroke={cameraMode === 'mijia' ? '#3B82F6' : '#27272A'}
                  strokeOpacity={cameraMode === 'mijia' ? '0.6' : '1'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Ground Baseline */}
                <line x1="28" y1="164" x2="332" y2="164" stroke="#3F3F46" strokeWidth="1.5" />

                {/* Feeder Upper Body (Front Elevation) */}
                <rect
                  x="114"
                  y="20"
                  width="132"
                  height="100"
                  rx="14"
                  fill="#141418"
                  stroke="#D4D4D8"
                  strokeWidth="1.5"
                />
                {/* Minimal Top Lid Seam */}
                <line x1="115" y1="31" x2="245" y2="31" stroke="#3F3F46" strokeWidth="1.25" />

                {/* Recessed Lower Dispensing Alcove */}
                <path
                  d="M126 120 L126 95 Q126 86 135 86 L225 86 Q234 86 234 95 L234 120"
                  fill="#0B0B0E"
                  stroke="#71717A"
                  strokeWidth="1.35"
                />

                {/* Food Bowl Base Tray (Front Elevation) */}
                <path
                  d="M96 125 Q96 117 108 117 L252 117 Q264 117 264 125 L270 156 Q270 164 258 164 L102 164 Q90 164 90 156 Z"
                  fill="#141418"
                  stroke="#D4D4D8"
                  strokeWidth="1.5"
                />

                {/* Inner Stainless Steel Bowl Basin */}
                <rect
                  x="108"
                  y="123"
                  width="144"
                  height="26"
                  rx="12"
                  fill="#1C1C22"
                  stroke="#71717A"
                  strokeWidth="1.25"
                />
                {/* Subtle Kibble Mound Inside Bowl */}
                <path
                  d="M124 143 Q152 132 180 137 Q208 132 236 143"
                  fill="none"
                  stroke="#52525B"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />

                {cameraMode === 'mijia' ? (
                  <>
                    {/* Centered Mijia Golden-Eye Lens Housing on Center Axis */}
                    <rect
                      x="166"
                      y="88"
                      width="28"
                      height="13"
                      rx="6.5"
                      fill="#27272A"
                      stroke="#60A5FA"
                      strokeWidth="1"
                    />
                    <circle cx="180" cy="94.5" r="4.2" fill="#3B82F6" />
                    <circle cx="180" cy="94.5" r="1.6" fill="#FFFFFF" />

                    {/* Symmetric Wide-Angle FOV Cone Covering 100% of Bowl */}
                    <polygon
                      points="180,99 88,160 272,160"
                      fill="#3B82F6"
                      fillOpacity="0.18"
                      stroke="#60A5FA"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    {/* Lens Position Pointer */}
                    <line x1="196" y1="94" x2="256" y2="70" stroke="#60A5FA" strokeWidth="1" />
                    <text
                      x="260"
                      y="73"
                      fontSize="10"
                      fontWeight="600"
                      fill="#60A5FA"
                    >
                      {lang === 'zh' ? '食盆正中央镜头' : 'Bowl-Center Lens'}
                    </text>

                    {/* Full Coverage Label */}
                    <text
                      x="180"
                      y="139"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="600"
                      fill="#93C5FD"
                    >
                      {lang === 'zh' ? '对称俯瞰 · 食盆 100% 全覆盖' : 'Symmetric View · 100% Bowl'}
                    </text>
                  </>
                ) : (
                  <>
                    {/* Rival Central Chute (Occupied by Dispenser, Pushing Lens to Side) */}
                    <rect
                      x="166"
                      y="90"
                      width="28"
                      height="16"
                      rx="3"
                      fill="#27272A"
                      stroke="#52525B"
                      strokeWidth="1"
                    />

                    {/* Rival Side-Offset Lens Housing on Left Side */}
                    <rect
                      x="128"
                      y="89"
                      width="22"
                      height="12"
                      rx="6"
                      fill="#27272A"
                      stroke="#F87171"
                      strokeWidth="1"
                    />
                    <circle cx="136" cy="95" r="4" fill="#EF4444" />
                    <circle cx="136" cy="95" r="1.4" fill="#FFFFFF" />

                    {/* Asymmetric Oblique FOV Cone Skewed to Left */}
                    <polygon
                      points="136,99 44,158 198,154"
                      fill="#EF4444"
                      fillOpacity="0.16"
                      stroke="#F87171"
                      strokeWidth="1.35"
                      strokeDasharray="4 3"
                    />

                    {/* Clear Right-Side Bowl Blind Spot */}
                    <rect
                      x="192"
                      y="124"
                      width="58"
                      height="24"
                      rx="8"
                      fill="#7F1D1D"
                      fillOpacity="0.45"
                      stroke="#F87171"
                      strokeWidth="1.25"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="221"
                      y="139"
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight="600"
                      fill="#FCA5A5"
                    >
                      {lang === 'zh' ? '右侧盲区' : 'Blind Spot'}
                    </text>

                    {/* Side-Lens Position Pointer */}
                    <line x1="126" y1="95" x2="88" y2="70" stroke="#F87171" strokeWidth="1" />
                    <text
                      x="16"
                      y="73"
                      fontSize="10"
                      fontWeight="600"
                      fill="#FCA5A5"
                    >
                      {lang === 'zh' ? '侧面偏置镜头' : 'Side-Offset Lens'}
                    </text>
                  </>
                )}

                {/* Body & Bowl Captions */}
                <text x="180" y="60" textAnchor="middle" fontSize="10" fill="#A1A1AA">
                  {lang === 'zh' ? '主机储粮舱' : 'Feeder Body'}
                </text>
                <text x="180" y="180" textAnchor="middle" fontSize="10" fill="#A1A1AA">
                  {lang === 'zh' ? '正视图 · 不锈钢食盆区' : 'Front View · Stainless Bowl'}
                </text>
              </svg>
            </div>
          </div>

          {/* Visibility Score Bar & Copy */}
          <div className="mt-4 border-t border-white/10 pt-4">
            <div className="flex items-baseline justify-between text-xs">
              <span className="font-semibold text-white">
                {cameraMode === 'mijia'
                  ? lang === 'zh'
                    ? '米家正中碗上主摄 · 正视图食盆中央 0 盲区'
                    : 'Mijia Centered Lens · 0° Asymmetric Blind Spot'
                  : lang === 'zh'
                    ? '常见竞品侧置镜头 · 偏离中轴导致一侧盲区'
                    : 'Rival Side-Offset Lens · Off-Axis Occlusion'}
              </span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  cameraMode === 'mijia' ? 'text-blue-400' : 'text-rose-400'
                }`}
              >
                {cameraMode === 'mijia' ? '100%' : '42%'}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full transition-all duration-200 ${
                  cameraMode === 'mijia' ? 'bg-blue-500' : 'bg-rose-500'
                }`}
                style={{ width: cameraMode === 'mijia' ? '100%' : '42%' }}
              />
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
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
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141418] p-5 lg:col-span-6">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-white">
                {lang === 'zh'
                  ? '多爆品矩阵套餐打包测算器'
                  : 'Multi-SKU Smart Pet Bundle Calculator'}
              </p>
              <span className="font-mono text-[11px] text-zinc-500">
                {lang === 'zh' ? '脱敏模拟推演' : 'Simulated Model'}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-zinc-400">
              {lang === 'zh'
                ? '勾选组合 SKU（2 件模拟 10% 套装折扣，3 件模拟 15% 组合折扣），观察客单与决策价值变化'
                : 'Toggle items (2 items = 10% simulated bundle, 3 items = 15%) to inspect basket value'}
            </p>

            {/* Interactive Checkboxes */}
            <div className="mt-4 space-y-2.5">
              {BUNDLE_CATALOG.map((item) => {
                const checked = Boolean(selectedMap[item.id]);
                return (
                  <label
                    key={item.id}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors ${
                      checked
                        ? 'border-white/35 bg-white/[0.07]'
                        : 'border-white/10 bg-[#0E0E12] hover:border-white/25'
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleItem(item.id)}
                        className="mt-0.5 h-4 w-4 accent-blue-500"
                      />
                      <span>
                        <span className="block text-sm font-medium text-white">
                          {t(item.title, lang)}
                        </span>
                        <span className="block text-[11px] text-zinc-400">
                          {t(item.role, lang)}
                        </span>
                      </span>
                    </span>
                    <span className="font-mono text-sm font-semibold text-zinc-200 tabular-nums shrink-0">
                      ¥{item.price}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Bundle Pricing Readout */}
          <div className="mt-5 rounded-xl border border-white/10 bg-[#0C0C0F] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-zinc-400">
                  {lang === 'zh'
                    ? `已选 ${bundle.selectedCount} 件 · 模拟套装到手价`
                    : `${bundle.selectedCount} Selected · Simulated Bundle Price`}
                </p>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-semibold text-white tabular-nums">
                    ¥{bundle.bundlePrice}
                  </span>
                  {bundle.savings > 0 && (
                    <span className="font-mono text-sm text-zinc-500 line-through tabular-nums">
                      ¥{bundle.originalTotal}
                    </span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-right">
                <div>
                  <p className="text-[11px] text-zinc-400">
                    {lang === 'zh' ? '套装立省' : 'Savings'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-emerald-400 tabular-nums">
                    {bundle.savings > 0
                      ? `¥${bundle.savings} (-${Math.round(bundle.discountRate * 100)}%)`
                      : '¥0'}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-zinc-400">
                    {lang === 'zh' ? '客单价提升' : 'AOV Lift'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-blue-400 tabular-nums">
                    {bundle.aovMultiple.toFixed(2)}×
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
              {t(tierInsight[bundle.tierKey], lang)}
            </p>
          </div>
        </div>
      </div>

      {/* 4-Stage 3-Month Cross-Spring-Festival Timeline */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
        {FEEDER_TIMELINE.map((step) => (
          <div key={step.phase} className="bg-[#141418] p-4">
            <p className="font-mono text-[11px] font-medium text-blue-400">
              {lang === 'zh' ? step.phase : step.phaseEn}
            </p>
            <p className="mt-1.5 text-sm font-semibold text-white">
              {t(step.title, lang)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              {t(step.detail, lang)}
            </p>
          </div>
        ))}
      </div>

      <AgentTransferBar
        lang={lang}
        headline={{
          zh: '用“一图看懂的结构差异 + 场景化打包”破解 Personal Agent 同质化竞争',
          en: 'Beat AI Agent Commoditization with One Visual Proof Point + Scenario Packaging',
        }}
        detail={{
          zh: '面对市面上同质化的 AI 助手宣传，用可对比的真实任务场景直观击穿竞品痛点，并将多端能力（桌面/手机/长记忆）打包成清晰的订阅组合，缩短用户的付费犹豫期。',
          en: 'Instead of repeating generic AI buzzwords, anchor differentiation on one visual before/after workflow proof and package cross-device + memory features into an effortless upgrade tier.',
        }}
      />
    </div>
  );
}
