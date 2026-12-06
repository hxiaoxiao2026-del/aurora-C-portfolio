import { useState } from 'react';
import { ArrowUpRight, ChevronDown, FolderOpen } from 'lucide-react';
import {
  CASE_STUDIES,
  ORIGINAL_ARCHIVE_DIRS,
  UI_COPY,
} from '../data/portfolioData';
import type { CaseStudy, Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';
import { ConversionProofCard } from './ConversionProofCard';
import { ProgressiveImage } from './ProgressiveImage';

interface CaseStudiesSectionProps {
  lang: Lang;
  onSelectCase: (study: CaseStudy) => void;
}

function CaseImage({
  study,
  lang,
  objectPositionClass = 'object-center',
}: {
  study: CaseStudy;
  lang: Lang;
  objectPositionClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-zinc-900 p-6 text-center text-white">
        <div>
          <p className="font-mono text-xs text-zinc-400">{study.index}</p>
          <p className="mt-1 text-sm font-medium">{t(study.title, lang)}</p>
        </div>
      </div>
    );
  }

  return (
    <ProgressiveImage
      src={study.image}
      alt={t(study.imageAlt, lang)}
      darkSurface={study.imageDarkBg}
      onError={() => setFailed(true)}
      className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
        study.imageFit === 'contain'
          ? 'object-contain p-4'
          : `object-cover ${objectPositionClass}`
      }`}
    />
  );
}

export function CaseStudiesSection({
  lang,
  onSelectCase,
}: CaseStudiesSectionProps) {
  const [archiveOpen, setArchiveOpen] = useState<boolean>(false);

  const [leadCase, ...secondaryCases] = CASE_STUDIES;

  return (
    <section id="cases" className="scroll-mt-20 border-b border-zinc-200 bg-[#FAFAFA] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col gap-5 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-tight text-[#1D4ED8]">
              {lang === 'zh'
                ? '代表项目实绩 · 定位边界 × 版本分层 × 转化验证'
                : 'Selected Work · Positioning × Tiering × Verified Growth'}
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl">
              {t(UI_COPY.sections.casesHeading, lang)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
              {t(UI_COPY.sections.casesSub, lang)}
            </p>
          </div>
          <p className="font-mono text-xs text-zinc-500 whitespace-nowrap shrink-0 tabular-nums">
            {lang === 'zh' ? '01 — 03 · 点击展开完整复盘' : '01 — 03 · Click for Full Audits'}
          </p>
        </div>

        {/* Lead Case 01: Balanced 12-Col Editorial Feature Spread (Zero Nested Cards) */}
        <article className="group mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Visual Anchor */}
            <button
              type="button"
              onClick={() => onSelectCase(leadCase)}
              aria-label={
                lang === 'zh'
                  ? `查看 ${leadCase.title.zh} 完整复盘`
                  : `Read full case study: ${leadCase.title.en}`
              }
              className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] lg:col-span-6 lg:aspect-auto lg:min-h-[440px] ${
                leadCase.imageDarkBg ? 'bg-[#08080A]' : 'bg-zinc-100'
              }`}
            >
              <CaseImage
                study={leadCase}
                lang={lang}
                objectPositionClass={leadCase.imagePosition ?? 'object-center'}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-md border border-white/15 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
              >
                <span>{lang === 'zh' ? '完整复盘' : 'Full Audit'}</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </button>

            {/* Right Clean Monograph Column */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                  <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                    {leadCase.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(leadCase.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t(leadCase.timeframe, lang)}</span>
                </div>

                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-zinc-950 [text-wrap:balance] sm:text-2xl">
                  {t(leadCase.title, lang)}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {t(leadCase.oneLiner, lang)}
                </p>

                {/* Crisp 3-Column Tabular Metrics */}
                <div className="mt-6 grid grid-cols-3 gap-4 border-y border-zinc-200/80 py-5">
                  {leadCase.metrics.map((m) => (
                    <div key={m.label.en}>
                      <p className="font-mono text-lg font-semibold tracking-tight text-zinc-950 tabular-nums sm:text-xl">
                        {t(m.value, lang)}
                      </p>
                      <p className="mt-1 text-[11px] leading-snug text-zinc-500">
                        {t(m.label, lang)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Single Distilled Strategic Takeaway (No Nested Box, Clean Whitespace) */}
                <div className="mt-5 space-y-2">
                  <p className="font-mono text-[11px] font-medium text-zinc-500">
                    {lang === 'zh'
                      ? '核心洞察 · 迁移至阶跃 Personal Agent'
                      : 'Core Insight · Transfer to StepFun Personal Agent'}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-700">
                    {t(leadCase.deepDive.reflection, lang)}
                  </p>
                </div>
              </div>

              {/* Quiet Editorial Action Bar */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-5">
                <div className="flex flex-wrap items-center gap-4">
                  {leadCase.originalLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <span>{t(link.label, lang)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCase(leadCase)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <span>
                    {lang === 'zh' ? '完整复盘与边界诊断' : 'Full Audit & Boundary Matrix'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Featured Cases 02 & 03: Twin Gallery Monograph Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {secondaryCases.map((study) => (
            <article
              key={study.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCase(study)}
                  aria-label={
                    lang === 'zh'
                      ? `查看 ${study.title.zh} 完整案例`
                      : `View full case: ${study.title.en}`
                  }
                  className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-zinc-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
                    study.imageDarkBg ? 'bg-[#08080A]' : 'bg-zinc-100'
                  }`}
                >
                  <CaseImage
                    study={study}
                    lang={lang}
                    objectPositionClass={study.imagePosition ?? 'object-center'}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-md border border-white/15 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <span>{lang === 'zh' ? '完整案例' : 'Full Case'}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>

                <div className="p-7">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                    <span className="font-mono font-semibold text-[#1D4ED8] tabular-nums">
                      {study.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{t(study.category, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(study.timeframe, lang)}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-zinc-950 [text-wrap:balance] sm:text-xl">
                    {t(study.title, lang)}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {t(study.oneLiner, lang)}
                  </p>

                  {/* Clean Hairline Metrics Strip */}
                  <div className="mt-5 grid grid-cols-3 gap-3 border-y border-zinc-200/80 py-4">
                    {study.metrics.map((m) => (
                      <div key={m.label.en}>
                        <p className="font-mono text-base font-semibold tracking-tight text-zinc-950 tabular-nums">
                          {t(m.value, lang)}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
                          {t(m.label, lang)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Single Unboxed Takeaway */}
                  <p className="mt-4 text-xs leading-relaxed text-zinc-600">
                    <span className="font-semibold text-zinc-950">
                      {lang === 'zh' ? '阶跃能力迁移：' : 'StepFun Transfer: '}
                    </span>
                    {t(study.deepDive.reflection, lang)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 px-7 py-4">
                <div className="flex flex-wrap items-center gap-4">
                  {study.originalLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    >
                      <span>{t(link.label, lang)}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCase(study)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                >
                  <span>{lang === 'zh' ? '查看完整复盘' : 'Read Full Case'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Part 2: Verified Post-Launch Conversion & Channel-Split Attribution Board */}
        <ConversionProofCard lang={lang} />

        {/* Part 3: Quiet Appendix — Expandable Original Portfolio Archive Directory */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            aria-controls="original-archive-drawer"
            className="flex w-full flex-col items-start justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:flex-row sm:items-center sm:px-7"
          >
            <div className="flex items-center gap-3">
              <FolderOpen className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="text-sm font-semibold text-zinc-950">
                  {lang === 'zh'
                    ? '原站完整物料与成片目录'
                    : 'Full Original Portfolio Archive'}
                </span>
                <span className="text-xs text-zinc-500">
                  {lang === 'zh'
                    ? '11 款新品策划 · 12 套详情页 · 品牌官网 · 16+ 条视频原档'
                    : '11 GTM decks · 12 PDPs · Brand site · 16+ commercial films'}
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0">
              <span>
                {archiveOpen
                  ? lang === 'zh'
                    ? '收起'
                    : 'Hide'
                  : lang === 'zh'
                    ? '展开直达'
                    : 'Expand'}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  archiveOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </span>
          </button>

          {archiveOpen && (
            <div
              id="original-archive-drawer"
              className="grid grid-cols-1 gap-px border-t border-zinc-200 bg-zinc-200 lg:grid-cols-3"
            >
              {ORIGINAL_ARCHIVE_DIRS.map((group) => (
                <div key={group.id} className="flex flex-col justify-between bg-[#FAFAFA] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-[#1D4ED8]">{group.num}.</span>
                      <span className="text-zinc-500">{t(group.countLabel, lang)}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950">
                      {t(group.title, lang)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                      {t(group.summary, lang)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2 border-t border-zinc-200/80 pt-4">
                    {group.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-950 hover:text-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        <span>{t(link.label, lang)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
