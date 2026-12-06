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
        className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white"
      >
        {/* Top Compact Editorial Header + Experiment Tabs + Source Visual Gallery Trigger */}
        <div className="border-b border-zinc-200 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                {lang === 'zh'
                  ? '增长结果验证 · 落地页改版前后真实转化复盘'
                  : 'Verified Growth Proof · Post-Launch Landing-Page Conversion Audits'}
              </p>
              <h3 className="mt-1 text-lg font-semibold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-xl">
                {lang === 'zh'
                  ? '用真实转化率与分渠道归因，判断哪种说法真正有效'
                  : 'Proving Which Messaging Works with Real Conversion & Channel Data'}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {/* Interactive Experiment Segmented Control */}
              <div
                role="tablist"
                aria-label={lang === 'zh' ? '真实转化对照实验切换' : 'Conversion Experiment Selector'}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-[#FAFAFA] p-1"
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
                      className={`min-h-8 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                        isSelected
                          ? 'bg-zinc-950 text-white'
                          : 'text-zinc-600 hover:bg-white hover:text-zinc-950'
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-900 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-1"
              >
                <Images className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lang === 'zh' ? '查看原始素材' : 'Original Visuals'}</span>
                <span className="font-mono text-[11px] opacity-70 tabular-nums">4P</span>
              </button>
            </div>
          </div>
        </div>

        {/* Fixed Active Experiment Summary Strip */}
        <div className="flex flex-col gap-1.5 border-b border-zinc-200 bg-[#FAFAFA] px-5 py-3 sm:px-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-zinc-950">
              {t(activeExp.title, lang)}
            </p>
            <p className="mt-0.5 font-mono text-[11px] text-zinc-500 tabular-nums">
              {t(activeExp.periodLabel, lang)}
            </p>
          </div>
          <p className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums whitespace-nowrap shrink-0">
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
            className="editorial-scroll h-[380px] overflow-y-auto px-5 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:h-[400px] sm:px-7"
          >
            <div key={activeExp.id} className="animate-panel-settle space-y-6">
              {/* View 1: Verified Data Table + Attribution & Transfer */}
              <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
                {/* Left: Concise Change Note + Compact Tabular Comparison */}
                <div className="flex flex-col lg:col-span-7">
                  <p className="mb-3 text-xs leading-relaxed text-zinc-600">
                    <span className="font-semibold text-zinc-950">
                      {lang === 'zh' ? '改版动作：' : 'Page Change: '}
                    </span>
                    {t(activeExp.whatChanged, lang)}
                  </p>

                  <div className="flex-1 overflow-x-auto rounded-xl border border-zinc-200 bg-[#FAFAFA]">
                    <table className="h-full w-full min-w-[500px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-zinc-200 bg-white text-[11px] font-semibold text-zinc-500">
                          <th scope="col" className="whitespace-nowrap px-3.5 py-2.5">
                            {lang === 'zh' ? '渠道 / 指标' : 'Channel / Metric'}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right">
                            {t(activeExp.baselineLabel, lang)}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-3 py-2.5 text-right">
                            {t(activeExp.revisedLabel, lang)}
                          </th>
                          <th scope="col" className="whitespace-nowrap px-3.5 py-2.5 text-right">
                            {lang === 'zh' ? '同周期变化与判定' : 'Relative Delta'}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200/80">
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
                              className="transition-colors hover:bg-white"
                            >
                              <td className="whitespace-nowrap px-3.5 py-2.5 align-middle">
                                <span className="font-semibold text-zinc-950">
                                  {t(row.channel, lang)}
                                </span>
                                <span className="mx-1.5 text-zinc-300" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-zinc-600">{t(row.metric, lang)}</span>
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 text-right font-mono text-zinc-500 tabular-nums align-middle">
                                {formatMetricValue(row.baselineValue, row.unit)}
                              </td>
                              <td className="whitespace-nowrap px-3 py-2.5 text-right font-mono font-semibold text-zinc-950 tabular-nums align-middle">
                                {formatMetricValue(row.revisedValue, row.unit)}
                              </td>
                              <td className="whitespace-nowrap px-3.5 py-2.5 text-right align-middle">
                                <div className="inline-flex flex-col items-end">
                                  <span
                                    className={`inline-flex items-center gap-0.5 font-mono font-semibold tabular-nums ${
                                      isPositive ? 'text-emerald-700' : 'text-amber-700'
                                    }`}
                                  >
                                    {delta.relativeChangePct >= 0 ? (
                                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    ) : (
                                      <ArrowDownRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    )}
                                    <span>{delta.formattedDelta}</span>
                                  </span>
                                  <span className="text-[11px] text-zinc-500">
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
                </div>

                {/* Right: Unified Hairline Attribution & Transfer Readout (Zero Nested Cards) */}
                <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] lg:col-span-5">
                  <div className="divide-y divide-zinc-200/80">
                    <div className="p-4">
                      <p className="font-mono text-[11px] font-semibold text-zinc-950">
                        {lang === 'zh' ? '01 · 数据归因结论' : '01 · Attribution Readout'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {t(activeExp.diagnosis, lang)}
                      </p>
                    </div>

                    <div className="p-4">
                      <p className="font-mono text-[11px] font-semibold text-zinc-950">
                        {lang === 'zh' ? '02 · 落地迭代动作' : '02 · Shipped Iteration'}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                        {t(activeExp.nextIteration, lang)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-zinc-900 bg-zinc-950 p-4 text-white">
                    <p className="font-mono text-[11px] font-semibold text-blue-400">
                      {lang === 'zh'
                        ? '03 · 迁移至阶跃 Personal Agent'
                        : '03 · Transfer to StepFun Personal Agent'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-200">
                      {t(activeExp.agentTransfer, lang)}
                    </p>
                  </div>
                </div>
              </div>

              {/* View 2 (Scroll Down): Continuous Multi-Channel Iterations */}
              <div className="border-t border-zinc-200 pt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-semibold text-zinc-950">
                    {lang === 'zh'
                      ? '同阶段持续迭代 · 分渠道首屏重排与信任背书加固'
                      : 'Ongoing Channel Iterations · Hook Reordering & Trust Proof'}
                  </p>
                  <p className="font-mono text-[11px] text-zinc-500">
                    {lang === 'zh'
                      ? '抖音定制 · 20+ 专车页 · 上市后反馈校准'
                      : 'Douyin · 20+ Vehicle Pages · Calibration'}
                  </p>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
                  {CHANNEL_ITERATIONS.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3.5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-zinc-950">{t(item.sku, lang)}</p>
                        <p className="mt-0.5 text-[11px] text-zinc-500">{t(item.channel, lang)}</p>
                        <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                          {t(item.action, lang)}
                        </p>
                      </div>
                      <p className="mt-2.5 border-t border-zinc-200/80 pt-2 text-[11px] font-medium text-[#1D4ED8]">
                        {t(item.proof, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* View 3 (Scroll Down): Original Visual Source Filmstrip (Click any to inspect full slide) */}
              <div className="border-t border-zinc-200 pt-5 pb-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-zinc-950">
                    {lang === 'zh'
                      ? '原始复盘图集预览 · 点击放大查看原稿详情'
                      : 'Original Deck Visuals · Click Any Slide to Inspect'}
                  </p>
                  <button
                    type="button"
                    onClick={() => openGalleryForExperiment(0)}
                    className="text-xs font-medium text-[#1D4ED8] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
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
                      className="group overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA] text-left transition-colors hover:border-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 bg-white">
                        <ProgressiveImage
                          src={slide.image}
                          alt={t(slide.imageAlt, lang)}
                          className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-2.5">
                        <p className="font-mono text-[10px] font-medium text-[#1D4ED8] tabular-nums">
                          {slide.num} / 0{CONVERSION_SOURCE_SLIDES.length}
                        </p>
                        <p className="mt-0.5 line-clamp-1 text-[11px] font-medium text-zinc-900">
                          {t(slide.title, lang)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Scroll Gradient Hint when more content exists below */}
          {!scrollState.atBottom && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 right-2 bottom-0 h-8 bg-gradient-to-t from-white via-white/80 to-transparent"
            />
          )}
        </div>

        {/* Quiet Compact Footer Bar: Scroll Progress Cue + Quick Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-[#FAFAFA] px-5 py-2.5 sm:px-7">
          <div className="flex items-center gap-3">
            <div
              aria-hidden="true"
              className="h-1 w-16 overflow-hidden rounded-full bg-zinc-200"
            >
              <div
                className="h-full bg-[#1D4ED8] transition-[width] duration-150"
                style={{ width: `${Math.max(12, scrollState.pct)}%` }}
              />
            </div>
            <span className="text-[11px] text-zinc-500">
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
            className="inline-flex min-h-8 items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-700 whitespace-nowrap transition-colors hover:bg-zinc-200/70 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <span>
              {lang === 'zh' ? '切换：' : 'Switch: '}
              {t(nextExp.tabLabel, lang)}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Editorial Obsidian Visual Lightbox for Original 4-Page Conversion Proof Slides */}
      {galleryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="source-gallery-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setGalleryOpen(false);
          }}
        >
          <div className="animate-modal-settle flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B0B0D] text-white shadow-2xl">
            {/* Lightbox Header */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                  <span className="font-mono font-medium text-blue-400 tabular-nums">
                    {currentSlide.num} / 0{CONVERSION_SOURCE_SLIDES.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lang === 'zh' ? '70mai 详情页及素材转化率分析原稿' : '70mai Original Conversion Review Deck'}
                  </span>
                </div>
                <h4
                  id="source-gallery-title"
                  className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base"
                >
                  {t(currentSlide.title, lang)}
                </h4>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label={lang === 'zh' ? '关闭原始素材图集' : 'Close original visuals viewer'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-zinc-200 transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Visual Canvas */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#141417] p-3 sm:p-5">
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
                className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex max-h-[58vh] w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white p-1.5 sm:p-2">
                <img
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={t(currentSlide.imageAlt, lang)}
                  referrerPolicy="no-referrer"
                  className="max-h-[55vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setActiveSlideIdx((prev) => (prev + 1) % CONVERSION_SOURCE_SLIDES.length)
                }
                aria-label={lang === 'zh' ? '下一页原始素材' : 'Next slide'}
                className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-950/80 text-white backdrop-blur-xs transition-colors hover:bg-white hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Lightbox Caption + 4-Slide Visual Filmstrip */}
            <div className="border-t border-white/10 bg-[#0B0B0D] px-5 py-4 sm:px-6">
              <p className="text-xs leading-relaxed text-zinc-300">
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
                      className={`group flex items-center gap-2.5 overflow-hidden rounded-lg border p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        isCurrent
                          ? 'border-blue-400 bg-white/[0.1]'
                          : 'border-white/10 bg-white/[0.03] hover:border-white/30'
                      }`}
                    >
                      <div className="h-10 w-16 shrink-0 overflow-hidden rounded bg-white">
                        <img
                          src={slide.image}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="hidden min-w-0 sm:block">
                        <p className="font-mono text-[10px] text-zinc-400 tabular-nums">
                          {slide.num}
                        </p>
                        <p className="truncate text-[11px] font-medium text-zinc-100">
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
