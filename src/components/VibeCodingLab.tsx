import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AI_FAILURE_CASES } from '../data/llmDefenseData';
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
  const [viewMode, setViewMode] = useState<'prototypes' | 'failures'>('prototypes');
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
    if (rect && rect.top < 78) {
      tablistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const tabs: { id: LabTab; num: string; label: string }[] = [
    { id: 'agent', num: '01', label: lang === 'zh' ? 'Agent 承诺边界' : 'Agent Boundary' },
    { id: 'flora', num: '02', label: lang === 'zh' ? 'FLORA 手势控花' : 'FLORA Gesture' },
    { id: 'pricing', num: '03', label: lang === 'zh' ? '四维定价沙盘' : 'Pricing Sandbox' },
    { id: 'bundle', num: '04', label: lang === 'zh' ? '视角与联购' : 'FOV & Bundle' },
    { id: 'concurrency', num: '05', label: lang === 'zh' ? '并发排期推演' : 'Launch Triage' },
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
    <section
      id="vibe-lab"
      className="scroll-mt-20 border-b border-[#E6EDF6] bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Header + Unified Segmented Mode Toggle */}
        <div className="flex flex-col gap-5 border-b border-[#E6EDF6] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
              {lang === 'zh'
                ? '03 · Q5 · AI 深度实作与边界剖析'
                : '03 · Q5 · AI PROTOTYPES & FAILURE AUDITS'}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-[32px] sm:leading-[1.18]">
              {lang === 'zh' ? (
                <>
                  <span>5 个可点开的交互原型，</span>
                  <span className="text-[#D4830A]">与 3 组真实失败样本剖析</span>
                </>
              ) : (
                <>
                  <span>5 Live Interactive Prototypes </span>
                  <span className="text-[#D4830A]">&amp; 3 Real Failure Audits</span>
                </>
              )}
            </h2>
            <p className="mt-2 text-sm leading-[1.7] text-[#525D70] sm:text-[15px]">
              {t(UI_COPY.sections.vibeSub, lang)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'zh' ? '切换 AI 原型与失败样本' : 'Switch prototypes and failure cases'}
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-[#F3F7FD] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'prototypes'}
              onClick={() => setViewMode('prototypes')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                viewMode === 'prototypes'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  viewMode === 'prototypes' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                05
              </span>
              <span>{lang === 'zh' ? '交互原型实操' : 'Live Prototypes'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'failures'}
              onClick={() => setViewMode('failures')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                viewMode === 'failures'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  viewMode === 'failures' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                03
              </span>
              <span>{lang === 'zh' ? 'AI 失败样本剖析' : 'Failure Cases'}</span>
            </button>
          </div>
        </div>

        {/* Mode A: 5 Clickable Interactive Prototypes */}
        {viewMode === 'prototypes' ? (
          <div key="proto-mode" className="animate-panel-settle mt-6">
            {/* Unified 5-Tab Segmented Bar */}
            <div
              ref={tablistRef}
              role="tablist"
              aria-label={lang === 'zh' ? 'Vibe Coding 交互原型列表' : 'Vibe Coding Prototypes'}
              className="inline-flex scroll-mt-24 flex-wrap items-center gap-1 rounded-[20px] border border-[#DCE6F5] bg-[#F3F7FD] p-1 sm:rounded-full"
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
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                      isActive
                        ? 'bg-[#1449B8] text-white shadow-xs'
                        : 'text-[#525D70] hover:bg-white hover:text-[#12151C]'
                    }`}
                  >
                    <span className="font-mono opacity-80 tabular-nums">{tab.num}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Prototype Exhibition Frame */}
            <div className="gallery-shadow mt-4 overflow-hidden rounded-[26px] border border-[#E6EDF6] bg-white">
              <div key={activeTab} className="animate-panel-settle p-5 sm:p-7">
                {activeTab === 'agent' && <AgentBoundaryProto lang={lang} />}
                {activeTab === 'flora' && <FloraGestureProto lang={lang} />}
                {activeTab === 'pricing' && <PricingSandboxProto lang={lang} />}
                {activeTab === 'bundle' && <BundleVisualProto lang={lang} />}
                {activeTab === 'concurrency' && <ConcurrencyRecoveryProto lang={lang} />}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => selectTabWithScrollGuard(prevTab.id)}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-3.5 py-1 text-xs font-semibold text-[#525D70] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prevTab.label}</span>
                </button>

                <span className="font-mono text-xs font-medium text-[#7D889B] tabular-nums">
                  {tabs[activeIndex].num} / 0{tabs.length}
                </span>

                <button
                  type="button"
                  onClick={() => selectTabWithScrollGuard(nextTab.id)}
                  className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-[#12151C] px-3.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#1449B8] active:scale-95"
                >
                  <span>{nextTab.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Mode B: Structured Hairline 3-Card AI Failure Cases Audit */
          <div key="failure-mode" className="animate-panel-settle mt-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525D70]">
              <p>
                {lang === 'zh'
                  ? '主动晒出模型真实崩坏点：证明我知道边界在哪，就像 A810 主动明标「前 4K 后 1080P」。'
                  : 'Showing real failure modes proves I know where models break—just like explicitly labeling A810 specs.'}
              </p>
              <span className="font-mono text-[#1449B8]">
                ChatGPT · Claude · Gemini · DeepSeek · 海螺 · 即梦
              </span>
            </div>

            <div className="gallery-shadow grid grid-cols-1 divide-y divide-[#E6EDF6] overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {AI_FAILURE_CASES.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                      <span className="font-bold text-[#D4830A]">CASE {item.num}</span>
                      <span className="text-[#7D889B]">{t(item.tool, lang)}</span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold tracking-[-0.02em] text-[#12151C]">
                      {t(item.scenario, lang)}
                    </h3>

                    <div className="mt-4 divide-y divide-[#E6EDF6] border-t border-[#E6EDF6]">
                      <div className="py-3">
                        <p className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#D4830A]">
                          {lang === 'zh' ? '01 · 真实崩坏点' : '01 · FAILURE MODE'}
                        </p>
                        <p className="mt-1 text-xs leading-[1.68] text-[#12151C]">
                          {t(item.failureMode, lang)}
                        </p>
                      </div>

                      <div className="py-3">
                        <p className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#7D889B]">
                          {lang === 'zh' ? '02 · 工程与提示修正' : '02 · ITERATION FIX'}
                        </p>
                        <p className="mt-1 text-xs leading-[1.68] text-[#525D70]">
                          {t(item.iterationFix, lang)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 border-t border-[#DCE6F5] pt-3">
                    <p className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#1449B8]">
                      {lang === 'zh' ? '03 · 对外承诺红线' : '03 · PROMISE BOUNDARY'}
                    </p>
                    <p className="mt-1 text-xs font-semibold leading-[1.68] text-[#1449B8]">
                      {t(item.boundaryCopy, lang)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
