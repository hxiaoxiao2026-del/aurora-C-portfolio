import { useState } from 'react';
import { ArrowUpRight, ChevronDown, FolderOpen } from 'lucide-react';
import {
  CASE_STUDIES,
  ORIGINAL_ARCHIVE_DIRS,
  UI_COPY,
} from '../data/portfolioData';
import type { CaseStudy, Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';
import { ContentAndTranslationStudio } from './ContentAndTranslationStudio';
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
      <div className="flex h-full w-full items-center justify-center bg-[#F3F7FD] p-6 text-center text-[#12151C]">
        <div>
          <p className="font-mono text-xs font-semibold text-[#D4830A]">{study.index}</p>
          <p className="mt-1 text-sm font-semibold">{t(study.title, lang)}</p>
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
      className={`h-full w-full transition-transform duration-240 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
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

  return (
    <section
      id="cases"
      className="scroll-mt-20 border-b border-[#E6EDF6] bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Editorial Duotone Section Header */}
        <div className="flex flex-col gap-3 border-b border-[#E6EDF6] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
              {lang === 'zh'
                ? '01 · Q1 & Q2 · 内容增长与卖点翻译'
                : '01 · Q1 & Q2 · CONTENT GROWTH & VALUE TRANSLATION'}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-[32px] sm:leading-[1.18]">
              {lang === 'zh' ? (
                <>
                  <span>可复制的内容增长，</span>
                  <span className="text-[#D4830A]">与经转化率验证的卖点翻译</span>
                </>
              ) : (
                <>
                  <span>Replicable Content Growth </span>
                  <span className="text-[#D4830A]">&amp; Verified Value Translation</span>
                </>
              )}
            </h2>
            <p className="mt-2 text-sm leading-[1.7] text-[#525D70] sm:text-[15px]">
              {t(UI_COPY.sections.casesSub, lang)}
            </p>
          </div>
          <p className="font-mono text-xs text-[#7D889B] whitespace-nowrap shrink-0 tabular-nums">
            {lang === 'zh' ? '精简卡片 · 深度复盘点开即看' : 'Concise Cards · Deep Audits in Modal'}
          </p>
        </div>

        {/* Layer 1: Compact Unified Q1 / Q2 Proof Studio */}
        <ContentAndTranslationStudio lang={lang} />

        {/* Layer 2: Sleek 3-Column Flagship Case Gallery (Cuts 650px+ vertical height) */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.id}
              className="group gallery-shadow flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C8D8EE] hover:shadow-[0_22px_50px_-28px_rgba(20,56,128,0.18)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectCase(study)}
                  aria-label={
                    lang === 'zh'
                      ? `查看 ${study.title.zh} 完整复盘`
                      : `View full case: ${study.title.en}`
                  }
                  className={`relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[#E6EDF6] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8] ${
                    study.imageDarkBg ? 'bg-[#0E1117]' : 'bg-[#F3F7FD]'
                  }`}
                >
                  <CaseImage
                    study={study}
                    lang={lang}
                    objectPositionClass={study.imagePosition ?? 'object-center'}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#12151C]/82 px-3 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <span>{lang === 'zh' ? '完整复盘' : 'Full Audit'}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>

                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-x-2 text-xs text-[#7D889B]">
                    <span className="font-mono font-bold text-[#D4830A] tabular-nums">
                      {study.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{t(study.category, lang)}</span>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-base font-extrabold leading-snug tracking-[-0.02em] text-[#12151C] transition-colors duration-200 group-hover:text-[#1449B8]">
                    {t(study.title, lang)}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-[1.7] text-[#525D70]">
                    {t(study.oneLiner, lang)}
                  </p>

                  {/* Top 2 Sharpest Metrics */}
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#E6EDF6] pt-3.5">
                    {study.metrics.slice(0, 2).map((m) => (
                      <div key={m.label.en}>
                        <p className="font-mono text-base font-bold tracking-tight text-[#1449B8] tabular-nums">
                          {t(m.value, lang)}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#7D889B]">
                          {t(m.label, lang)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:px-6">
                {study.originalLinks[0] ? (
                  <a
                    href={study.originalLinks[0].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#525D70] hover:text-[#1449B8]"
                  >
                    <span>{lang === 'zh' ? '原站原稿' : 'Original'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => onSelectCase(study)}
                  className="inline-flex min-h-8 items-center gap-1 rounded-full bg-[#12151C] px-3.5 py-1 text-xs font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
                >
                  <span>{lang === 'zh' ? '深度复盘' : 'Deep Audit'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Layer 3: Compact 1-Screen A/B Conversion Verification + Lightbox */}
        <ConversionProofCard lang={lang} />

        {/* Quiet Collapsible Original Portfolio Directory */}
        <div className="gallery-shadow mt-5 overflow-hidden rounded-[22px] border border-[#E6EDF6] bg-white">
          <button
            type="button"
            onClick={() => setArchiveOpen((prev) => !prev)}
            aria-expanded={archiveOpen}
            aria-controls="original-archive-drawer"
            className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-[#F7FAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <FolderOpen className="h-4 w-4 shrink-0 text-[#1449B8]" aria-hidden="true" />
              <span className="truncate text-sm font-bold text-[#12151C]">
                {lang === 'zh' ? '原站完整策划、详情页与 17 支成片直达' : 'Full Original Decks, PDPs & 17 Film Reels'}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1449B8] whitespace-nowrap shrink-0">
              <span>{archiveOpen ? (lang === 'zh' ? '收起' : 'Hide') : lang === 'zh' ? '展开直达' : 'Expand'}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${archiveOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </span>
          </button>

          {archiveOpen && (
            <div
              id="original-archive-drawer"
              className="animate-panel-settle grid grid-cols-1 gap-px border-t border-[#E6EDF6] bg-[#E6EDF6] lg:grid-cols-3"
            >
              {ORIGINAL_ARCHIVE_DIRS.map((group) => (
                <div key={group.id} className="flex flex-col justify-between bg-[#F7FAFF] p-5">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#D4830A] tabular-nums">
                      {group.num} · {t(group.title, lang)}
                    </p>
                    <p className="mt-1.5 text-xs leading-[1.65] text-[#525D70]">
                      {t(group.summary, lang)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-white px-3 py-1 text-xs font-medium text-[#12151C] hover:border-[#1449B8] hover:text-[#1449B8]"
                      >
                        <span>{t(link.label, lang)}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#7D889B]" aria-hidden="true" />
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
