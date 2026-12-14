import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { HARDWARE_TO_AI_MAP, THIRTY_DAY_PLAN } from '../data/llmDefenseData';
import { UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface PlaybookSectionProps {
  lang: Lang;
}

export function PlaybookSection({ lang }: PlaybookSectionProps) {
  const [viewMode, setViewMode] = useState<'sprint' | 'transfer'>('sprint');
  const [activeWeekId, setActiveWeekId] = useState<string>(THIRTY_DAY_PLAN[0].id);
  const tablistRef = useRef<HTMLDivElement | null>(null);

  const activeIndex = Math.max(
    0,
    THIRTY_DAY_PLAN.findIndex((week) => week.id === activeWeekId),
  );
  const activeWeek = THIRTY_DAY_PLAN[activeIndex] ?? THIRTY_DAY_PLAN[0];
  const nextWeek = THIRTY_DAY_PLAN[(activeIndex + 1) % THIRTY_DAY_PLAN.length];

  const handleWeekKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const target = THIRTY_DAY_PLAN[(idx + 1) % THIRTY_DAY_PLAN.length];
      setActiveWeekId(target.id);
      document.getElementById(`week-tab-${target.id}`)?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const target = THIRTY_DAY_PLAN[(idx - 1 + THIRTY_DAY_PLAN.length) % THIRTY_DAY_PLAN.length];
      setActiveWeekId(target.id);
      document.getElementById(`week-tab-${target.id}`)?.focus();
    }
  };

  return (
    <section
      id="playbook"
      className="bg-glacial-section scroll-mt-20 border-b border-[#E6EDF6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Compact Header + Unified Segmented Mode Toggle */}
        <div className="flex flex-col gap-5 border-b border-[#DCE6F5] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
              {lang === 'zh'
                ? '04 · Q6 · 30 天周更与跨界迁移'
                : '04 · Q6 · 30-DAY SPRINT & CAPABILITY TRANSFER'}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-[32px] sm:leading-[1.18]">
              {viewMode === 'sprint' ? (
                lang === 'zh' ? (
                  <>
                    30 天大模型内容方案：
                    <span className="text-[#D4830A]">不追播放，死盯二创与首用</span>
                  </>
                ) : (
                  <>
                    30-Day LLM Plan:{' '}
                    <span className="text-[#D4830A]">Remixes Over Vanity Views</span>
                  </>
                )
              ) : lang === 'zh' ? (
                <>
                  为什么消费科技 GTM
                  <span className="text-[#D4830A]">能 1:1 迁移到大模型？</span>
                </>
              ) : (
                <>
                  Why Consumer Tech GTM{' '}
                  <span className="text-[#D4830A]">Maps 1:1 to LLMs</span>
                </>
              )}
            </h2>
            <p className="mt-2 text-sm leading-[1.7] text-[#525D70] sm:text-[15px]">
              {t(UI_COPY.sections.pillarsSub, lang)}
            </p>
            <p className="mt-2.5 text-xs leading-[1.68] text-[#7D889B]">
              {lang === 'zh'
                ? 'MiniMax 2026H1 开放平台及企业服务收入占比首次过半（63.4%），同期销售及分销开支同比 −17.9%——这意味着内容要同时服务创作者与开发者，且必须为「被二创」设计，而不是为曝光设计。（公开财报）'
                : "In H1 2026, MiniMax's open-platform and enterprise revenue passed 50% for the first time (63.4%), while sales & distribution spend fell 17.9% YoY. That means content has to serve creators and developers at once — and be designed for remixing, not for impressions. (Public filings)"}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'zh' ? '切换 30 天方案与跨行业转译表' : 'Switch 30-day plan and transfer map'}
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-white p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'sprint'}
              onClick={() => setViewMode('sprint')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                viewMode === 'sprint'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  viewMode === 'sprint' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                30D
              </span>
              <span>{lang === 'zh' ? '30 天周更方案' : '30-Day Plan'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'transfer'}
              onClick={() => setViewMode('transfer')}
              className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                viewMode === 'transfer'
                  ? 'bg-[#12151C] text-white shadow-xs'
                  : 'text-[#525D70] hover:text-[#12151C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  viewMode === 'transfer' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
                }`}
              >
                1:1
              </span>
              <span>{lang === 'zh' ? '硬件 → AI 能力转译表' : 'Hardware → AI Map'}</span>
            </button>
          </div>
        </div>

        {/* Mode A: Unified Swiss-Schedule 30-Day Sprint Plan */}
        {viewMode === 'sprint' ? (
          <div key="sprint-view" className="animate-panel-settle mt-6">
            <div className="gallery-shadow overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white">
              {/* Integrated Top Week Stepper Strip */}
              <div
                ref={tablistRef}
                role="tablist"
                aria-label={lang === 'zh' ? '30 天冲刺阶段' : '30-Day Sprint Stages'}
                className="grid grid-cols-2 divide-x divide-y divide-[#E6EDF6] border-b border-[#E6EDF6] bg-[#F7FAFF] lg:grid-cols-4 lg:divide-y-0"
              >
                {THIRTY_DAY_PLAN.map((week, idx) => {
                  const isSelected = week.id === activeWeek.id;
                  return (
                    <button
                      key={week.id}
                      type="button"
                      role="tab"
                      id={`week-tab-${week.id}`}
                      tabIndex={isSelected ? 0 : -1}
                      aria-selected={isSelected}
                      onClick={() => setActiveWeekId(week.id)}
                      onKeyDown={(e) => handleWeekKeyDown(e, idx)}
                      className={`relative flex flex-col items-start px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8] ${
                        isSelected
                          ? 'bg-white text-[#12151C]'
                          : 'text-[#525D70] hover:bg-white/60 hover:text-[#12151C]'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-bold tabular-nums ${
                          isSelected ? 'text-[#1449B8]' : 'text-[#D4830A]'
                        }`}
                      >
                        {week.weekLabel}
                      </span>
                      <span className="mt-1 text-xs font-bold sm:text-sm">
                        {t(week.title, lang)}
                      </span>
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1449B8]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div
                key={activeWeek.id}
                className="animate-panel-settle grid grid-cols-1 gap-6 p-6 sm:p-7 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <p className="text-base font-extrabold text-[#12151C] sm:text-lg">
                      {activeWeek.weekLabel} · {t(activeWeek.title, lang)}
                    </p>
                    <p className="mt-2 text-sm leading-[1.72] text-[#525D70]">
                      {t(activeWeek.focus, lang)}
                    </p>
                    <div className="mt-4 border-t border-[#E6EDF6] pt-3.5">
                      <p className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[#1449B8]">
                        {lang === 'zh' ? '阶段判据' : 'NORTH STAR'}
                      </p>
                      <p className="mt-1 text-xs font-bold leading-[1.65] text-[#12151C]">
                        {t(activeWeek.metrics, lang)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 flex items-start gap-2 border-t border-[#E6EDF6] pt-3 text-xs text-[#525D70]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1449B8]" aria-hidden="true" />
                    <span>{t(activeWeek.provenAnchor, lang)}</span>
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-5 border-t border-[#E6EDF6] pt-5 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                  <ul className="space-y-3 text-sm leading-[1.7] text-[#12151C]">
                    {activeWeek.actions.map((action, idx) => (
                      <li key={action.en} className="flex items-start gap-2.5">
                        <span className="pt-0.5 font-mono text-xs font-bold text-[#D4830A] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{t(action, lang)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EDF6] pt-4 text-xs">
                    <div>
                      <span className="font-mono font-semibold text-[#1449B8]">
                        {lang === 'zh' ? '硬交付：' : 'Deliverables: '}
                      </span>
                      <span className="font-semibold text-[#12151C]">
                        {activeWeek.deliverables.map((d) => t(d, lang)).join(' · ')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveWeekId(nextWeek.id)}
                      className="inline-flex items-center gap-1 font-semibold text-[#1449B8] transition-colors hover:text-[#0E3791] hover:underline whitespace-nowrap"
                    >
                      <span>{nextWeek.weekLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Mode B: Crisp 6-Row Hardware -> AI Translation Table */
          <div key="transfer-view" className="animate-panel-settle mt-6">
            <div className="gallery-shadow hidden overflow-hidden rounded-[24px] border border-[#E6EDF6] bg-white md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] font-mono text-[11px] font-semibold tracking-[0.06em] text-[#7D889B]">
                    <th className="w-[33%] px-6 py-3.5">{lang === 'zh' ? '过往已验证实战' : 'Proven Experience'}</th>
                    <th className="w-[37%] px-5 py-3.5">{lang === 'zh' ? '对应大模型产品营销' : 'LLM Marketing Equivalent'}</th>
                    <th className="w-[30%] px-6 py-3.5">{lang === 'zh' ? '同构逻辑' : 'Why It Transfers'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EDF6]">
                  {HARDWARE_TO_AI_MAP.map((row, idx) => (
                    <tr key={row.hardwarePhrase.en} className="transition-colors hover:bg-[#F7FAFF]/75">
                      <td className="px-6 py-3.5 text-[13px] text-[#525D70]">
                        <span className="mr-2 font-mono text-xs font-bold text-[#D4830A] tabular-nums">
                          0{idx + 1}.
                        </span>
                        {t(row.hardwarePhrase, lang)}
                      </td>
                      <td className="px-5 py-3.5 text-[13px] font-bold text-[#1449B8]">
                        {t(row.aiPhrase, lang)}
                      </td>
                      <td className="px-6 py-3.5 text-xs leading-[1.65] text-[#525D70]">
                        {t(row.rationale, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2.5 md:hidden">
              {HARDWARE_TO_AI_MAP.map((row, idx) => (
                <div
                  key={row.hardwarePhrase.en}
                  className="rounded-[18px] border border-[#E6EDF6] bg-white p-4 text-xs"
                >
                  <p className="text-[#7D889B]">
                    <span className="mr-1.5 font-mono font-bold text-[#D4830A] tabular-nums">0{idx + 1}.</span>
                    {t(row.hardwarePhrase, lang)}
                  </p>
                  <p className="mt-1 font-bold text-[#1449B8]">→ {t(row.aiPhrase, lang)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
