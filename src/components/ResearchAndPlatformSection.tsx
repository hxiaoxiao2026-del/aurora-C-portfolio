import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  AUDIENCE_TRANSLATIONS,
  PLATFORM_REWRITES,
  RESEARCH_DECISIONS,
} from '../data/llmDefenseData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface ResearchAndPlatformSectionProps {
  lang: Lang;
}

export function ResearchAndPlatformSection({ lang }: ResearchAndPlatformSectionProps) {
  const [sectionTab, setSectionTab] = useState<'q3' | 'q4'>('q3');
  const [activePlatformId, setActivePlatformId] = useState<'douyin' | 'xiaohongshu' | 'tiktok'>(
    'douyin',
  );
  const activePlatform =
    PLATFORM_REWRITES.find((p) => p.id === activePlatformId) ?? PLATFORM_REWRITES[0];

  return (
    <section
      id="research-platform"
      className="bg-glacial-section scroll-mt-20 border-b border-[#E6EDF6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Unified Header + Gallery Segmented Q3 / Q4 Toggle */}
        <div className="flex flex-col gap-5 border-b border-[#DCE6F5] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
              {lang === 'zh'
                ? '02 · Q3 & Q4 · 调研反哺与平台转译'
                : '02 · Q3 & Q4 · RESEARCH FEEDBACK & PLATFORM REWRITES'}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-[32px] sm:leading-[1.18]">
              {sectionTab === 'q3' ? (
                lang === 'zh' ? (
                  <>
                    调研不是走流程，
                    <span className="text-[#D4830A]">而是否掉了什么、改了产品什么</span>
                  </>
                ) : (
                  <>
                    Research Isn&apos;t a Checklist —{' '}
                    <span className="text-[#D4830A]">It Fixes Product Claims</span>
                  </>
                )
              ) : lang === 'zh' ? (
                <>
                  同一 AI 能力一稿三版，
                  <span className="text-[#D4830A]">为不同平台重写钩子与节奏</span>
                </>
              ) : (
                <>
                  One AI Asset, Three Platforms —{' '}
                  <span className="text-[#D4830A]">Native Hooks &amp; Pacing</span>
                </>
              )}
            </h2>
          </div>

          {/* Unified Gallery Segmented Switcher */}
          <div
            role="tablist"
            aria-label={lang === 'zh' ? '切换调研反哺与平台转译' : 'Switch Q3 Research and Q4 Platforms'}
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={sectionTab === 'q3'}
              onClick={() => setSectionTab('q3')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                sectionTab === 'q3'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  sectionTab === 'q3' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                Q3
              </span>
              <span>{lang === 'zh' ? '调研反哺产品（4 项）' : 'Research → Product (4)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={sectionTab === 'q4'}
              onClick={() => setSectionTab('q4')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                sectionTab === 'q4'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  sectionTab === 'q4' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                Q4
              </span>
              <span>{lang === 'zh' ? '一稿三版平台转译' : '3-Platform Rewrites'}</span>
            </button>
          </div>
        </div>

        {/* Panel Q3: Ultra-Crisp 4-Row Research Decision Table */}
        {sectionTab === 'q3' ? (
          <div key="q3-view" className="animate-panel-settle mt-6">
            <div className="gallery-shadow hidden overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] font-mono text-[11px] font-semibold tracking-[0.06em] text-[#7D889B]">
                    <th className="w-[30%] px-6 py-3.5">{lang === 'zh' ? '调研 / 实测发现' : 'Finding'}</th>
                    <th className="w-[21%] px-5 py-3.5">{lang === 'zh' ? '因此否掉' : 'Killed'}</th>
                    <th className="w-[27%] px-5 py-3.5">{lang === 'zh' ? '改成 / 反哺产品' : 'Pivot / Product Fix'}</th>
                    <th className="w-[22%] px-6 py-3.5">{lang === 'zh' ? '验证结果' : 'Outcome'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EDF6]">
                  {RESEARCH_DECISIONS.map((row) => (
                    <tr key={row.id} className="align-top transition-colors hover:bg-[#F7FAFF]/75">
                      <td className="px-6 py-4 text-[13px] leading-[1.68] text-[#12151C]">
                        <span className="mr-2 font-mono text-xs font-bold text-[#D4830A] tabular-nums">
                          {row.num}.
                        </span>
                        {t(row.finding, lang)}
                      </td>
                      <td className="px-5 py-4 text-[13px] leading-[1.68] text-[#7D889B] line-through decoration-[#C8D8EE]">
                        {t(row.rejected, lang)}
                      </td>
                      <td className="px-5 py-4 text-[13px] font-semibold leading-[1.68] text-[#12151C]">
                        {t(row.pivotedTo, lang)}
                        {row.isProductFeedback && (
                          <span className="mt-1 block font-mono text-[11px] text-[#1449B8]">
                            {lang === 'zh' ? '↑ 直接反哺产品宣称' : '↑ Direct Product Fix'}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-[13px] font-semibold leading-[1.68] text-[#1449B8]">
                        {t(row.outcome, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards (<768px) */}
            <div className="space-y-3 md:hidden">
              {RESEARCH_DECISIONS.map((row) => (
                <article
                  key={row.id}
                  className="gallery-shadow rounded-[20px] border border-[#E6EDF6] bg-white p-4 text-xs"
                >
                  <p className="font-semibold text-[#12151C]">
                    <span className="mr-1.5 font-mono text-[#D4830A] tabular-nums">{row.num}.</span>
                    {t(row.finding, lang)}
                  </p>
                  <p className="mt-2 text-[#7D889B] line-through">{t(row.rejected, lang)}</p>
                  <p className="mt-1.5 font-semibold text-[#12151C]">→ {t(row.pivotedTo, lang)}</p>
                  <p className="mt-1 font-semibold text-[#1449B8]">{t(row.outcome, lang)}</p>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Panel Q4: Hairline 3-Platform Rewrite Workshop + Unified 3-Audience Bar */
          <div key="q4-view" className="animate-panel-settle mt-6 space-y-4">
            <div className="gallery-shadow overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white">
              {/* Segmented 3-Platform Track */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:px-7">
                <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-white p-1">
                  {PLATFORM_REWRITES.map((item) => {
                    const isSelected = item.id === activePlatform.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePlatformId(item.id)}
                        className={`min-h-8 rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                          isSelected
                            ? 'bg-[#1449B8] text-white'
                            : 'text-[#525D70] hover:text-[#12151C]'
                        }`}
                      >
                        {t(item.platform, lang)}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-xs font-semibold text-[#1449B8] tabular-nums">
                  {t(activePlatform.northStarMetrics, lang)}
                </span>
              </div>

              {/* Hairline 3-Column Script Breakdown (No Nested Boxes) */}
              <div
                key={activePlatform.id}
                className="animate-panel-settle grid grid-cols-1 divide-y divide-[#E6EDF6] lg:grid-cols-3 lg:divide-x lg:divide-y-0"
              >
                <div className="bg-[#F7FAFF]/60 p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#1449B8]">
                    {lang === 'zh' ? '01 · 黄金钩子与开篇' : '01 · HOOK & OPENER'}
                  </p>
                  <p className="mt-2.5 text-[13px] font-bold leading-snug text-[#12151C]">
                    {t(activePlatform.hookRule, lang)}
                  </p>
                  <p className="mt-2 text-xs leading-[1.72] text-[#525D70]">
                    {t(activePlatform.openingScript, lang)}
                  </p>
                </div>

                <div className="bg-white p-5 sm:p-6">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#7D889B]">
                    {lang === 'zh' ? '02 · 中段实录与 CTA' : '02 · BODY & CTA'}
                  </p>
                  <p className="mt-2.5 text-[13px] font-medium leading-[1.7] text-[#12151C]">
                    {t(activePlatform.bodyStructure, lang)}
                  </p>
                  <p className="mt-2 text-xs leading-[1.7] text-[#525D70]">
                    {t(activePlatform.subtitleAndCta, lang)}
                  </p>
                </div>

                <div className="flex flex-col justify-between bg-white p-5 sm:p-6">
                  <div>
                    <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] text-[#D4830A]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'zh' ? '03 · 同构渠道实绩' : '03 · PROVEN ANCHOR'}</span>
                    </p>
                    <p className="mt-2.5 text-[13px] font-semibold leading-[1.7] text-[#12151C]">
                      {t(activePlatform.provenAnchor, lang)}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E6EDF6] pt-3 text-[11px] text-[#7D889B]">
                    {lang === 'zh'
                      ? '补充：含 52.2 万年度媒体采买（值得买等）执行结案经验。'
                      : 'Also managed ¥522K annual media buys & post-mortems.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Unified Hairline 3-Audience One-Liner Strip */}
            <div className="gallery-shadow grid grid-cols-1 divide-y divide-[#E6EDF6] overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {AUDIENCE_TRANSLATIONS.map((item) => (
                <div key={item.id} className="px-5 py-4 text-xs">
                  <p className="font-bold text-[#12151C]">{t(item.audience, lang)}</p>
                  <p className="mt-1.5 flex items-center gap-1.5 font-semibold text-[#1449B8]">
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#D4830A]" aria-hidden="true" />
                    <span>{t(item.afterCopy, lang)}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
