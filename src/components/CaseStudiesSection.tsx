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
    <section id="cases" className="scroll-mt-20 border-b border-zinc-200 bg-[#FAFAFA] py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              {lang === 'zh'
                ? '代表项目实绩 · 定位边界 × 多版本分层 × 真实转化验证'
                : 'Shipped Proof · Positioning × Tiering × Verified Conversion'}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl">
              {t(UI_COPY.sections.casesHeading, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              {t(UI_COPY.sections.casesSub, lang)}
            </p>
          </div>
          <p className="font-mono text-xs text-zinc-500 whitespace-nowrap shrink-0 tabular-nums">
            {lang === 'zh' ? '01 — 03 · 点击展开完整复盘' : '01 — 03 · Full Audits Inside'}
          </p>
        </div>

          {/* Lead Case 01: Full-Width Editorial Feature Card */}
          <article className="group mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <button
                type="button"
                onClick={() => onSelectCase(leadCase)}
                aria-label={
                  lang === 'zh'
                    ? `查看 ${leadCase.title.zh} 完整复盘`
                    : `Read full case study: ${leadCase.title.en}`
                }
                className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] lg:col-span-5 lg:aspect-auto lg:min-h-[380px] ${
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
                  className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                >
                  <span>{lang === 'zh' ? '完整复盘' : 'Full Audit'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              </button>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
                    <span className="font-mono font-medium text-[#1D4ED8]">{leadCase.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(leadCase.category, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(leadCase.timeframe, lang)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{t(leadCase.company, lang)}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-zinc-950 sm:text-2xl">
                    {t(leadCase.title, lang)}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                    {t(leadCase.oneLiner, lang)}
                  </p>

                  {/* 3 Tabular Metrics */}
                  <div className="mt-6 grid grid-cols-3 gap-4 border-y border-zinc-200/80 py-4">
                    {leadCase.metrics.map((m) => (
                      <div key={m.label.en}>
                        <p className="font-mono text-lg font-semibold text-zinc-950 tabular-nums sm:text-xl">
                          {t(m.value, lang)}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500">{t(m.label, lang)}</p>
                      </div>
                    ))}
                  </div>

                  {/* Unified Strategic Depth: Positioning Trade-Off + Reflection + Promise Boundary */}
                  <div className="mt-5 space-y-4 text-sm">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-zinc-950">
                          {lang === 'zh' ? '定位取舍' : 'Positioning Trade-Off'}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                          {t(leadCase.deepDive.positioningStrategy, lang)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-950">
                          {lang === 'zh' ? '迁移至阶跃 Personal Agent' : 'Transfer to StepFun Personal Agent'}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                          {t(leadCase.deepDive.reflection, lang)}
                        </p>
                      </div>
                    </div>

                    {leadCase.deepDive.diagnosis && (
                      <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4">
                        <p className="text-xs font-semibold text-zinc-900">
                          {lang === 'zh'
                            ? '演示口径 vs 真实承诺边界（节选）'
                            : 'Demo Claim vs. Real Promise Boundary (Highlights)'}
                        </p>
                        <div className="mt-3 hidden grid-cols-12 gap-3 border-b border-zinc-200 pb-2 text-[11px] font-medium text-zinc-500 sm:grid">
                          <span className="sm:col-span-3">
                            {lang === 'zh' ? '卡点维度' : 'Dimension'}
                          </span>
                          <span className="sm:col-span-5">
                            {lang === 'zh' ? '真实边界 / 摩擦' : 'Real Boundary / Friction'}
                          </span>
                          <span className="sm:col-span-4">
                            {lang === 'zh' ? '可执行解法' : 'Actionable Fix'}
                          </span>
                        </div>
                        <div className="mt-1 divide-y divide-zinc-200/80 text-xs sm:mt-0">
                          {leadCase.deepDive.diagnosis.map((row) => (
                            <div
                              key={row.dimension.en}
                              className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3"
                            >
                              <span className="font-medium text-zinc-950 sm:col-span-3">
                                {t(row.dimension, lang)}
                              </span>
                              <span className="text-zinc-600 sm:col-span-5">
                                {t(row.promiseBoundary, lang)}
                              </span>
                              <span className="font-medium text-zinc-900 sm:col-span-4">
                                {t(row.action, lang)}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Footer: Full Modal + Verified Original Site Links */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-5">
                  <div className="flex flex-wrap items-center gap-4">
                    {leadCase.originalLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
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
                      {lang === 'zh' ? '阅读完整复盘与跨模块诊断' : 'Read Full Audit & Diagnosis'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* Secondary Featured Cases 02 & 03 */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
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
                    className={`relative block aspect-[16/9] w-full cursor-pointer overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] ${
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
                      className="pointer-events-none absolute right-3.5 bottom-3.5 inline-flex items-center gap-1 rounded-md border border-white/15 bg-zinc-950/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <span>{lang === 'zh' ? '完整案例' : 'Full Case'}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </button>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
                      <span className="font-mono font-medium text-[#1D4ED8]">{study.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(study.category, lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(study.timeframe, lang)}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-zinc-950 sm:text-xl">
                      {t(study.title, lang)}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {t(study.oneLiner, lang)}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-3 border-y border-zinc-200/80 py-3.5">
                      {study.metrics.map((m) => (
                        <div key={m.label.en}>
                          <p className="font-mono text-base font-semibold text-zinc-950 tabular-nums">
                            {t(m.value, lang)}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-zinc-500">
                            {t(m.label, lang)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 space-y-3 text-xs leading-relaxed">
                      <div>
                        <p className="font-semibold text-zinc-950">
                          {lang === 'zh' ? '核心难点与定位解法' : 'Core Constraint & Positioning'}
                        </p>
                        <p className="mt-1 text-zinc-600">
                          {t(study.deepDive.positioningStrategy, lang)}
                        </p>
                      </div>
                      <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-3.5">
                        <p className="font-semibold text-zinc-900">
                          {lang === 'zh' ? '迁移至阶跃 Personal Agent' : 'Transfer to StepFun Personal Agent'}
                        </p>
                        <p className="mt-1 text-zinc-600">
                          {t(study.deepDive.reflection, lang)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 px-6 py-4 sm:px-7">
                  <div className="flex flex-wrap items-center gap-3.5">
                    {study.originalLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        <span>{t(link.label, lang)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectCase(study)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-950 hover:bg-zinc-950 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                  >
                    <span>{lang === 'zh' ? '查看完整案例' : 'View Full Case'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Verified Post-Launch Conversion & Channel-Split Attribution Board */}
          <ConversionProofCard lang={lang} />

          {/* Expandable Original Portfolio Archive Directory (inspired by both reference sites) */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
            <button
              type="button"
              onClick={() => setArchiveOpen((prev) => !prev)}
              aria-expanded={archiveOpen}
              aria-controls="original-archive-drawer"
              className="flex w-full flex-col items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8] sm:flex-row sm:items-center sm:px-7"
            >
              <div className="flex items-start gap-3.5">
                <FolderOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    {lang === 'zh'
                      ? '按需展开 · 原站完整物料与成片直达目录'
                      : 'Expand Full Original Archive Directory'}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    {lang === 'zh'
                      ? '11 款新品策划 · 12 套电商详情页 · 品牌官网与 4K 平台 · 16+ 条视频与 TVC 原档直达'
                      : 'Direct access to all 7 original visual pages: GTM playbooks, 12 PDPs, brand site, IP, and 16+ commercial films'}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 whitespace-nowrap shrink-0">
                <span>
                  {archiveOpen
                    ? lang === 'zh'
                      ? '收起原档目录'
                      : 'Hide Directory'
                    : lang === 'zh'
                      ? '展开原档目录'
                      : 'Open Directory'}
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
