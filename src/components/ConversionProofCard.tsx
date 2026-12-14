import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from 'lucide-react';
import {
  CHANNEL_ITERATIONS,
  CONVERSION_EXPERIMENTS,
  CONVERSION_SOURCE_SLIDES,
} from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import {
  computeConversionDelta,
  formatMetricValue,
  t,
} from '../utils/pmmCalculators';
import { ProgressiveImage } from './ProgressiveImage';

interface ConversionProofCardProps {
  lang: Lang;
}

export function ConversionProofCard({ lang }: ConversionProofCardProps) {
  const [activeId, setActiveId] = useState<string>(CONVERSION_EXPERIMENTS[0].id);
  const [scrollState, setScrollState] = useState({ pct: 0, atBottom: false });
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  const scrollBoxRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeIdx = Math.max(
    0,
    CONVERSION_EXPERIMENTS.findIndex((item) => item.id === activeId),
  );
  const activeExp = CONVERSION_EXPERIMENTS[activeIdx] ?? CONVERSION_EXPERIMENTS[0];
  const nextExp = CONVERSION_EXPERIMENTS[(activeIdx + 1) % CONVERSION_EXPERIMENTS.length];

  const handleSelectExperiment = (nextId: string) => {
    setActiveId(nextId);
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
    setScrollState({ pct: 0, atBottom: false });
  };

  const handleScroll = () => {
    const el = scrollBoxRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 2) {
      setScrollState({ pct: 100, atBottom: true });
      return;
    }
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    setScrollState({ pct, atBottom: el.scrollTop >= maxScroll - 8 });
  };

  useEffect(() => {
    handleScroll();
  }, [activeId, lang]);

  const openGalleryForExperiment = (slideIndex?: number) => {
    if (typeof slideIndex === 'number') {
      setActiveSlideIdx(slideIndex);
    } else {
      const matchedIdx = CONVERSION_SOURCE_SLIDES.findIndex(
        (s) => s.experimentId === activeExp.id,
      );
      setActiveSlideIdx(matchedIdx >= 0 ? matchedIdx : 0);
    }
    setGalleryOpen(true);
  };

  useEffect(() => {
    if (!galleryOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setGalleryOpen(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setActiveSlideIdx((prev) => (prev + 1) % CONVERSION_SOURCE_SLIDES.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setActiveSlideIdx(
          (prev) =>
            (prev - 1 + CONVERSION_SOURCE_SLIDES.length) % CONVERSION_SOURCE_SLIDES.length,
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [galleryOpen]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const delta = event.key === 'ArrowRight' ? 1 : -1;
      const next =
        CONVERSION_EXPERIMENTS[
          (idx + delta + CONVERSION_EXPERIMENTS.length) % CONVERSION_EXPERIMENTS.length
        ];
      handleSelectExperiment(next.id);
      document.getElementById(`conversion-tab-${next.id}`)?.focus();
    }
  };

  const currentSlide =
    CONVERSION_SOURCE_SLIDES[activeSlideIdx] ?? CONVERSION_SOURCE_SLIDES[0];

  return (
    <>
      <div
        id="conversion-proof"
        className="gallery-shadow mt-7 scroll-mt-24 overflow-hidden rounded-[26px] border border-[#E6EDF6] bg-white"
      >
        {/* Top Compact Editorial Header + Experiment Tabs + Source Visual Gallery Trigger */}
        <div className="border-b border-[#E6EDF6] px-5 py-5 sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold tracking-[0.04em] text-[#1449B8]">
                {lang === 'zh'
                  ? 'VERIFIED GROWTH PROOF · 落地页改版前后真实转化复盘'
                  : 'VERIFIED GROWTH PROOF · POST-LAUNCH CONVERSION AUDITS'}
              </p>
              <h3 className="mt-1.5 text-lg font-extrabold tracking-[-0.025em] text-[#12151C] [text-wrap:balance] sm:text-xl">
                {lang === 'zh' ? (
                  <>
                    <span>用真实转化率与分渠道归因，</span>
                    <span className="text-[#D4830A]">判断哪种说法真正有效</span>
                  </>
                ) : (
                  <>
                    <span>Proving Which Messaging Works </span>
                    <span className="text-[#D4830A]">with Real Channel Data</span>
                  </>
                )}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Interactive Experiment Segmented Control */}
              <div
                role="tablist"
                aria-label={lang === 'zh' ? '真实转化对照实验切换' : 'Conversion Experiment Selector'}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-[#F3F7FD] p-1"
              >
                {CONVERSION_EXPERIMENTS.map((exp, idx) => {
                  const isSelected = exp.id === activeExp.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      id={`conversion-tab-${exp.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      aria-selected={isSelected}
                      aria-controls={`conversion-panel-${exp.id}`}
                      onClick={() => handleSelectExperiment(exp.id)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`min-h-8 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                        isSelected
                          ? 'bg-[#12151C] text-white'
                          : 'text-[#525D70] hover:bg-white hover:text-[#12151C]'
                      }`}
                    >
                      {t(exp.tabLabel, lang)}
                    </button>
                  );
                })}
              </div>

              {/* Original Source Visuals Entry Button */}
              <button
                type="button"
                id="conversion-source-trigger"
                onClick={() => openGalleryForExperiment()}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-4 py-1.5 text-xs font-semibold text-[#12151C] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-1"
              >
                <Images className="h-3.5 w-3.5 shrink-0 text-[#1449B8]" aria-hidden="true" />
                <span>{lang === 'zh' ? '查看原始素材' : 'Original Visuals'}</span>
                <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">4P</span>
              </button>
            </div>
          </div>
        </div>

        {/* Fixed Active Experiment Summary Strip */}
        <div className="flex flex-col gap-1.5 border-b border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-bold text-[#12151C]">
              {t(activeExp.title, lang)}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-[#7D889B] tabular-nums">
              {t(activeExp.periodLabel, lang)}
            </p>
          </div>
          <p className="font-mono text-xs font-bold text-[#1449B8] tabular-nums whitespace-nowrap shrink-0">
            {t(activeExp.headlineResult, lang)}
          </p>
        </div>

        {/* Single-Screen Scrollable Viewport with Visible Side Vertical Scrollbar */}
        <div className="relative">
          <div
            ref={scrollBoxRef}
            onScroll={handleScroll}
            role="tabpanel"
            id={`conversion-panel-${activeExp.id}`}
            aria-labelledby={`conversion-tab-${activeExp.id}`}
            tabIndex={0}
            aria-label={
              lang === 'zh'
                ? '真实转化复盘内容区，可上下滚动查看完整内容'
                : 'Scrollable conversion audit viewport'
            }
            className="editorial-scroll h-[390px] overflow-y-auto px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8] sm:h-[410px] sm:px-8"
          >
            <div key={activeExp.id} className="animate-panel-settle space-y-6">
              {/* View 1: Verified Data Table (Desktop) / Stacked Cards (Mobile <768px) + Attribution */}
              <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
                <div className="flex flex-col lg:col-span-7">
                  <p className="mb-3.5 text-xs leading-[1.7] text-[#525D70]">
                    <span className="font-bold text-[#12151C]">
                      {lang === 'zh' ? '改版动作：' : 'Page Change: '}
                    </span>
                    {t(activeExp.whatChanged, lang)}
                  </p>

                  {/* Desktop 4-Column Hairline Comparison Table (>=768px) */}
                  <div className="hidden flex-1 overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-white md:block">
                    <table className="h-full w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] text-[11px] font-semibold text-[#525D70]">
                          <th scope="col" className="whitespace-nowrap px-4 py-3">
                            {lang === 'zh' ? '渠道 / 指标' : 'Channel / Metric'}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-3 py-3 text-right">
                            {t(activeExp.baselineLabel, lang)}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-3 py-3 text-right">
                            {t(activeExp.revisedLabel, lang)}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-4 py-3 text-right">
                            {lang === 'zh' ? '同周期变化与判定' : 'Relative Delta'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6EDF6]">
                        {activeExp.rows.map((row) => {
                          const delta = computeConversionDelta(
                            row.revisedValue,
                            row.baselineValue,
                            row.metricKind,
                          );
                          const isPositive = delta.outcomeTone === 'positive';
                          return (
                            <tr
                              key={`${row.channel.en}-${row.metric.en}`}
                              className="transition-colors hover:bg-[#F7FAFF]"
                            >
                              <td className="whitespace-nowrap px-4 py-3 align-middle">
                                <span className="font-bold text-[#12151C]">
                                  {t(row.channel, lang)}
                                </span>
                                <span className="mx-1.5 text-[#C8D8EE]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-[#525D70]">{t(row.metric, lang)}</span>
                              </td>
                              <td className="whitespace-nowrap px-3 py-3 text-right font-mono text-[#7D889B] tabular-nums align-middle">
                                {formatMetricValue(row.baselineValue, row.unit)}
                              </td>
                              <td className="whitespace-nowrap px-3 py-3 text-right font-mono font-bold text-[#1449B8] tabular-nums align-middle">
                                {formatMetricValue(row.revisedValue, row.unit)}
                              </td>
                              <td className="whitespace-nowrap px-4 py-3 text-right align-middle">
                                <div className="inline-flex flex-col items-end">
                                  <span
                                    className={`inline-flex items-center gap-0.5 font-mono font-bold tabular-nums ${
                                      isPositive ? 'text-[#1449B8]' : 'text-[#D4830A]'
                                    }`}
                                  >
                                    {delta.relativeChangePct >= 0 ? (
                                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    ) : (
                                      <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    )}
                                    <span>{delta.formattedDelta}</span>
                                  </span>
                                  <span className="text-[11px] text-[#7D889B]">
                                    {t(row.statusNote, lang)}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Stacked Cards (<768px — Zero Horizontal Cutoff) */}
                  <div className="space-y-2.5 md:hidden">
                    {activeExp.rows.map((row) => {
                      const delta = computeConversionDelta(
                        row.revisedValue,
                        row.baselineValue,
                        row.metricKind,
                      );
                      const isPositive = delta.outcomeTone === 'positive';
                      return (
                        <div
                          key={`${row.channel.en}-${row.metric.en}`}
                          className="rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold text-[#12151C]">
                              {t(row.channel, lang)}
                              <span className="mx-1.5 text-[#C8D8EE]" aria-hidden="true">·</span>
                              <span className="font-medium text-[#525D70]">{t(row.metric, lang)}</span>
                            </p>
                            <span
                              className={`inline-flex items-center gap-0.5 font-mono text-xs font-bold tabular-nums ${
                                isPositive ? 'text-[#1449B8]' : 'text-[#D4830A]'
                              }`}
                            >
                              {delta.relativeChangePct >= 0 ? (
                                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              )}
                              <span>{delta.formattedDelta}</span>
                            </span>
                          </div>
                          <div className="mt-2 flex items-baseline justify-between gap-2 text-xs">
                            <span className="font-mono text-[#7D889B] tabular-nums">
                              {t(activeExp.baselineLabel, lang)} {formatMetricValue(row.baselineValue, row.unit)}
                              <span className="mx-1.5">→</span>
                              <strong className="font-bold text-[#1449B8]">
                                {formatMetricValue(row.revisedValue, row.unit)}
                              </strong>
                            </span>
                            <span className="text-[11px] text-[#7D889B]">
                              {t(row.statusNote, lang)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Unified Hairline Attribution & AI Product Transfer Readout */}
                <div className="flex flex-col justify-between overflow-hidden rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] lg:col-span-5">
                  <div className="divide-y divide-[#E6EDF6]">
                    <div className="p-4">
                      <p className="font-mono text-[11px] font-bold text-[#D4830A]">
                        {lang === 'zh' ? '01 · 数据归因结论' : '01 · ATTRIBUTION READOUT'}
                      </p>
                      <p className="mt-1.5 text-xs leading-[1.7] text-[#525D70]">
                        {t(activeExp.diagnosis, lang)}
                      </p>
                    </div>

                    <div className="p-4">
                      <p className="font-mono text-[11px] font-bold text-[#D4830A]">
                        {lang === 'zh' ? '02 · 落地迭代动作' : '02 · SHIPPED ITERATION'}
                      </p>
                      <p className="mt-1.5 text-xs leading-[1.7] text-[#525D70]">
                        {t(activeExp.nextIteration, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#DCE6F5] bg-[#EDF3FC] p-4">
                    <p className="font-mono text-[11px] font-bold text-[#1449B8]">
                      {lang === 'zh'
                        ? '03 · 迁移至大模型产品营销'
                        : '03 · TRANSFER TO LLM PRODUCT MARKETING'}
                    </p>
                    <p className="mt-1.5 text-xs leading-[1.7] text-[#12151C]">
                      {t(activeExp.agentTransfer, lang)}
                    </p>
                  </div>
                </div>
              </div>

              {/* View 2 (Scroll Down): Continuous Multi-Channel Iterations */}
              <div className="border-t border-[#E6EDF6] pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-bold text-[#12151C]">
                    {lang === 'zh'
                      ? '同阶段持续迭代 · 分渠道首屏重排与信任背书加固'
                      : 'Ongoing Channel Iterations · Hook Reordering & Trust Proof'}
                  </p>
                  <p className="font-mono text-[11px] text-[#7D889B]">
                    {lang === 'zh'
                      ? '抖音定制 · 20+ 专车页 · 上市后反馈校准'
                      : 'Douyin · 20+ Vehicle Pages · Calibration'}
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {CHANNEL_ITERATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] p-4"
                    >
                      <div>
                        <p className="text-xs font-bold text-[#12151C]">{t(item.sku, lang)}</p>
                        <p className="mt-0.5 text-[11px] text-[#7D889B]">{t(item.channel, lang)}</p>
                        <p className="mt-2 text-xs leading-[1.68] text-[#525D70]">
                          {t(item.action, lang)}
                        </p>
                      </div>
                      <p className="mt-2.5 border-t border-[#E6EDF6] pt-2 text-[11px] font-semibold text-[#1449B8]">
                        {t(item.proof, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* View 3 (Scroll Down): Original Visual Source Filmstrip */}
              <div className="border-t border-[#E6EDF6] pt-5 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#12151C]">
                    {lang === 'zh'
                      ? '原始复盘图集预览 · 点击放大查看原稿详情'
                      : 'Original Deck Visuals · Click Any Slide to Inspect'}
                  </p>
                  <button
                    type="button"
                    onClick={() => openGalleryForExperiment(0)}
                    className="text-xs font-semibold text-[#1449B8] underline-offset-4 hover:text-[#0E3791] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                  >
                    {lang === 'zh' ? '全屏图集查看全部 4 页 →' : 'Open Full 4-Slide Viewer →'}
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {CONVERSION_SOURCE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => openGalleryForExperiment(idx)}
                      className="group overflow-hidden rounded-[16px] border border-[#E6EDF6] bg-white text-left transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#1449B8] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E6EDF6] bg-[#F7FAFF]">
                        <ProgressiveImage
                          src={slide.image}
                          alt={t(slide.imageAlt, lang)}
                          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="font-mono text-[10px] font-bold text-[#D4830A] tabular-nums">
                          {slide.num} / 0{CONVERSION_SOURCE_SLIDES.length}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] font-semibold text-[#12151C]">
                          {t(slide.title, lang)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Scroll Gradient Hint */}
          {!scrollState.atBottom && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 right-2 bottom-0 h-8 bg-gradient-to-t from-white via-white/85 to-transparent"
            />
          )}
        </div>

        {/* Quiet Compact Footer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="h-1.5 w-16 overflow-hidden rounded-full bg-[#DCE6F5]"
            >
              <div
                className="h-full bg-gradient-to-r from-[#1449B8] to-[#D4830A] transition-[width] duration-150"
                style={{ width: `${Math.max(12, scrollState.pct)}%` }}
              />
            </div>
            <span className="text-[11px] text-[#7D889B]">
              {scrollState.atBottom
                ? lang === 'zh'
                  ? '已浏览完本实验完整复盘与原始图集'
                  : 'End of audit & source gallery'
                : lang === 'zh'
                  ? '上下滑动右侧进度条，查看分渠道迭代与原始图集'
                  : 'Scroll inside panel for channel iterations & source slides'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleSelectExperiment(nextExp.id)}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#12151C] whitespace-nowrap transition-colors hover:bg-[#EDF3FC] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
          >
            <span>
              {lang === 'zh' ? '切换：' : 'Switch: '}
              {t(nextExp.tabLabel, lang)}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Gallery Dark Theater Lightbox (Dark surface strictly confined to projection frame) */}
      {galleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="source-gallery-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/82 p-3 backdrop-blur-md sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGalleryOpen(false);
          }}
        >
          <div className="animate-modal-settle flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0E1117] text-white shadow-2xl">
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono font-semibold text-[#F0A52B] tabular-nums">
                    {currentSlide.num} / 0{CONVERSION_SOURCE_SLIDES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'zh' ? '70mai 详情页及素材转化率分析原稿' : '70mai Original Conversion Review Deck'}
                  </span>
                </div>
                <h4
                  id="source-gallery-title"
                  className="mt-0.5 truncate text-sm font-bold text-white sm:text-base"
                >
                  {t(currentSlide.title, lang)}
                </h4>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label={lang === 'zh' ? '关闭原始素材图集' : 'Close original visuals viewer'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-slate-200 transition-colors hover:bg-white hover:text-[#12151C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Visual Canvas */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#141923] p-3 sm:p-5">
              <button
                type="button"
                onClick={() =>
                  setActiveSlideIdx(
                    (prev) =>
                      (prev - 1 + CONVERSION_SOURCE_SLIDES.length) %
                      CONVERSION_SOURCE_SLIDES.length,
                  )
                }
                aria-label={lang === 'zh' ? '上一页原始素材' : 'Previous slide'}
                className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0E1117]/80 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#12151C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex max-h-[58vh] w-full items-center justify-center overflow-hidden rounded-[20px] border border-white/12 bg-white p-1.5 sm:p-2">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={t(currentSlide.imageAlt, lang)}
                  referrerPolicy="no-referrer"
                  className="max-h-[55vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveSlideIdx((prev) => (prev + 1) % CONVERSION_SOURCE_SLIDES.length)
                }
                aria-label={lang === 'zh' ? '下一页原始素材' : 'Next slide'}
                className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0E1117]/80 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#12151C] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Caption + 4-Slide Visual Filmstrip */}
            <div className="border-t border-white/10 bg-[#0E1117] px-5 py-4 sm:px-6">
              <p className="text-xs leading-relaxed text-slate-300">
                {t(currentSlide.caption, lang)}
              </p>

              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {CONVERSION_SOURCE_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      aria-label={`${slide.num}. ${t(slide.title, lang)}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      className={`group flex items-center gap-2.5 overflow-hidden rounded-xl border p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isCurrent
                          ? 'border-[#F0A52B] bg-white/[0.1]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/30'
                      }`}
                    >
                      <div className="h-10 w-16 shrink-0 overflow-hidden rounded-lg bg-white">
                        <img
                          src={slide.image}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="hidden min-w-0 sm:block">
                        <p className="font-mono text-[10px] text-[#F0A52B] tabular-nums">
                          {slide.num}
                        </p>
                        <p className="truncate text-[11px] font-medium text-slate-100">
                          {t(slide.title, lang)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
