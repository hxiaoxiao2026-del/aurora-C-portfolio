import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { assetUrl, t } from '../utils/pmmCalculators';
import { AgentBoundaryProto } from './vibe-lab/AgentBoundaryProto';
import { BundleVisualProto } from './vibe-lab/BundleVisualProto';
import { ConcurrencyRecoveryProto } from './vibe-lab/ConcurrencyRecoveryProto';
import { FloraGestureProto } from './vibe-lab/FloraGestureProto';
import { PricingSandboxProto } from './vibe-lab/PricingSandboxProto';

interface VibeCodingLabProps {
  lang: Lang;
}

type LabTab = 'agent' | 'flora' | 'pricing' | 'bundle' | 'concurrency';

export function VibeCodingLab({ lang }: VibeCodingLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>('agent');
  const tablistRef = useRef<HTMLDivElement | null>(null);
  const floraPrefetchedRef = useRef<boolean>(false);

  const prefetchFloraPoster = () => {
    if (floraPrefetchedRef.current) return;
    floraPrefetchedRef.current = true;
    const img = new Image();
    img.src = assetUrl('/assets/opt/flora-poster.webp');
  };

  const selectTabWithScrollGuard = (nextId: LabTab) => {
    setActiveTab(nextId);
    const rect = tablistRef.current?.getBoundingClientRect();
    if (rect && rect.top < 72) {
      tablistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tabs: { id: LabTab; num: string; label: string; sub: string }[] = [
    {
      id: 'agent',
      num: '01',
      label: lang === 'zh' ? 'Personal Agent 卖点边界' : 'Agent Promise Simulator',
      sub: lang === 'zh' ? '可输入任务 · 实时模拟满意度' : 'Type any task · live trust sim',
    },
    {
      id: 'flora',
      num: '02',
      label: lang === 'zh' ? 'FLORA · 手势隔空控花' : 'FLORA · Gesture Bloom',
      sub: lang === 'zh' ? 'AI 重度日作 · 手势视觉实拍' : 'Daily AI build · vision demo',
    },
    {
      id: 'pricing',
      num: '03',
      label: lang === 'zh' ? '饮水机 2 · 定价沙盘' : 'Fountain 2 · Margin',
      sub: lang === 'zh' ? '四维定价与成本拆解' : '4-factor BOM & fee math',
    },
    {
      id: 'bundle',
      num: '04',
      label: lang === 'zh' ? '喂食器 2 · 视角与联购' : 'Feeder 2 · FOV & Bundle',
      sub: lang === 'zh' ? '正视图对比与套餐测算' : 'Front FOV & bundle math',
    },
    {
      id: 'concurrency',
      num: '05',
      label: lang === 'zh' ? 'BW500 · 并发解危' : 'BW500 · Launch Triage',
      sub: lang === 'zh' ? '多品并发与一键止损' : 'Concurrency & recovery',
    },
  ];

  const activeIndex = tabs.findIndex((item) => item.id === activeTab);
  const prevTab = tabs[(activeIndex - 1 + tabs.length) % tabs.length];
  const nextTab = tabs[(activeIndex + 1) % tabs.length];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const target = tabs[(idx + 1) % tabs.length];
      setActiveTab(target.id);
      document.getElementById(`tab-${target.id}`)?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const target = tabs[(idx - 1 + tabs.length) % tabs.length];
      setActiveTab(target.id);
      document.getElementById(`tab-${target.id}`)?.focus();
    }
  };

  return (
    <section id="vibe-lab" className="scroll-mt-20 border-y border-white/10 bg-[#09090B] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs tracking-wide text-blue-400">
              {lang === 'zh'
                ? 'Vibe Coding · 可交互策略原型实验室'
                : 'Vibe Coding · Interactive Product Marketing Lab'}
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-3xl">
              {t(UI_COPY.sections.vibeHeading, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {t(UI_COPY.sections.vibeSub, lang)}
            </p>
          </div>
          <p className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
            {lang === 'zh' ? '01 — 05 · 支持点击与方向键切换' : '01 — 05 · Click or Arrow Keys'}
          </p>
        </div>

        {/* Interactive 5-Tab Switcher (Meltkit Hairline Bento Rail) */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={lang === 'zh' ? 'Vibe Coding 交互原型列表' : 'Vibe Coding Interactive Prototypes'}
          className="mt-8 grid scroll-mt-24 grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {tabs.map((tab, idx) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls={`panel-${tab.id}`}
                onMouseEnter={tab.id === 'flora' ? prefetchFloraPoster : undefined}
                onFocus={tab.id === 'flora' ? prefetchFloraPoster : undefined}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`flex min-h-14 flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                  isActive
                    ? 'border-white bg-white text-zinc-950'
                    : 'border-white/10 bg-[#111114] text-zinc-200 hover:border-white/25 hover:bg-[#16161A] hover:text-white'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isActive ? 'font-semibold text-[#1D4ED8]' : 'text-zinc-500'
                  }`}
                >
                  {tab.num}
                </span>
                <span className="mt-1 max-w-full truncate whitespace-nowrap text-sm font-semibold">
                  {tab.label}
                </span>
                <span
                  className={`mt-0.5 max-w-full truncate whitespace-nowrap text-xs ${
                    isActive ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Prototype Workspace with Precision Settle Motion & Sequential Stepping Footer */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
          <div key={activeTab} className="animate-panel-settle p-5 sm:p-8">
            {activeTab === 'agent' && <AgentBoundaryProto lang={lang} />}
            {activeTab === 'flora' && <FloraGestureProto lang={lang} />}
            {activeTab === 'pricing' && <PricingSandboxProto lang={lang} />}
            {activeTab === 'bundle' && <BundleVisualProto lang={lang} />}
            {activeTab === 'concurrency' && <ConcurrencyRecoveryProto lang={lang} />}
          </div>

          {/* Curated Exhibition Footer: Step smoothly across all 5 prototypes */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0D0D10] px-5 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => selectTabWithScrollGuard(prevTab.id)}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-zinc-300 whitespace-nowrap transition-colors active:scale-[0.985] hover:border-white/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span>
                {prevTab.num} · {prevTab.label}
              </span>
            </button>

            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {tabs[activeIndex].num} / 0{tabs.length}
            </span>

            <button
              type="button"
              onClick={() => selectTabWithScrollGuard(nextTab.id)}
              className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap transition-colors active:scale-[0.985] hover:border-white hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              <span>
                {lang === 'zh' ? '下一个原型：' : 'Next: '}
                {nextTab.num} · {nextTab.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
