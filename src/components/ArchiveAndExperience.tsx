import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronsUpDown, Globe } from 'lucide-react';
import { ENGLISH_EXECUTIVE_SUMMARY } from '../data/llmDefenseData';
import {
  CANDIDATE,
  EXPERIENCE_TIMELINE,
  ORIGINAL_URLS,
  UI_COPY,
} from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface ArchiveAndExperienceProps {
  lang: Lang;
}

export function ArchiveAndExperience({ lang }: ArchiveAndExperienceProps) {
  // Progressive Career Accordion: default ONLY #1 flagship role ('70mai') expanded to keep scroll airy
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'ai-native': false,
    '70mai': true,
    shundong: false,
    frontop: false,
  });
  const [showEnglishBio, setShowEnglishBio] = useState<boolean>(false);

  const allExpanded = EXPERIENCE_TIMELINE.every((exp) => Boolean(expandedIds[exp.id]));

  const toggleExp = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllExp = () => {
    if (allExpanded) {
      setExpandedIds({
        'ai-native': false,
        '70mai': true,
        shundong: false,
        frontop: false,
      });
    } else {
      const next: Record<string, boolean> = {};
      EXPERIENCE_TIMELINE.forEach((exp) => {
        next[exp.id] = true;
      });
      setExpandedIds(next);
    }
  };

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-b border-[#E6EDF6] bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Column: Credentials, Education & Quick Video/Hub Proof Links */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.1em] text-[#1449B8] tabular-nums">
                {lang === 'zh' ? '05 · 职业履历与岗位匹配' : '05 · CAREER TRACK & CREDENTIALS'}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#12151C] [text-wrap:balance] sm:text-3xl">
                {lang === 'zh' ? (
                  <>
                    职业履历
                    <span className="text-[#D4830A]">与岗位匹配度</span>
                  </>
                ) : (
                  <>
                    Career Track{' '}
                    <span className="text-[#D4830A]">&amp; Role Fit</span>
                  </>
                )}
              </h2>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#525D70]">
                {t(UI_COPY.sections.experienceSub, lang)}
              </p>
            </div>

            {/* 2×2 Hairline Credentials Snapshot */}
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-[#E6EDF6] bg-[#E6EDF6]">
              {[
                { num: '01', metric: lang === 'zh' ? '8 年 GTM' : '8+ Yrs GTM', label: lang === 'zh' ? '5.5y 小米生态 + 2.5y 4A' : '5.5y Xiaomi + 2.5y 4A' },
                { num: '02', metric: lang === 'zh' ? '17 支成片' : '17 Films', label: lang === 'zh' ? '30+ TVC 独立脚本跟组' : '30+ TVC Script-to-Post' },
                { num: '03', metric: lang === 'zh' ? 'AI 深度用户' : 'AI Power User', label: lang === 'zh' ? '5 个活原型 + 失败实测' : '5 Live Apps + Audits' },
                { num: '04', metric: lang === 'zh' ? '211 前 10%' : 'Top 10%', label: lang === 'zh' ? 'GPA 3.6 · 英语工作语言' : 'GPA 3.6 · Working EN' },
              ].map((item) => (
                <div key={item.num} className="bg-white p-3.5">
                  <span className="font-mono text-[11px] font-semibold text-[#D4830A] tabular-nums">
                    {item.num}.
                  </span>
                  <p className="mt-1 font-mono text-sm font-bold text-[#1449B8] tabular-nums">
                    {item.metric}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#525D70]">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Compact Education + Original Craft Links Card */}
            <div className="rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 text-xs">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold text-[#1449B8]">
                  {t(CANDIDATE.education.school, lang)}
                </p>
                <span className="font-mono text-[11px] text-[#7D889B] tabular-nums">
                  {CANDIDATE.education.period}
                </span>
              </div>
              <p className="mt-1 font-bold text-[#12151C]">{t(CANDIDATE.education.degree, lang)}</p>
              <p className="mt-1 leading-[1.6] text-[#525D70]">{t(CANDIDATE.education.honors, lang)}</p>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E6EDF6] pt-3.5">
                <a
                  href={ORIGINAL_URLS.videoTvc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-white px-3 py-1 font-semibold text-[#1449B8] hover:border-[#1449B8]"
                >
                  <span>{lang === 'zh' ? '17 支音视频成片' : '17 Film Reels'}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={ORIGINAL_URLS.brandWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#DCE6F5] bg-white px-3 py-1 font-semibold text-[#1449B8] hover:border-[#1449B8]"
                >
                  <span>{lang === 'zh' ? '4K 平台 & MaiX IP' : '4K Hub & IP'}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Progressive Career Accordion + Collapsible English Bio */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF6] pb-3.5">
              <p className="font-mono text-xs text-[#7D889B] tabular-nums">
                {lang === 'zh'
                  ? `0${EXPERIENCE_TIMELINE.length} 段经历 · 默认展开 5.5 年核心履历`
                  : `0${EXPERIENCE_TIMELINE.length} STAGES · CORE ROLE EXPANDED`}
              </p>
              <button
                type="button"
                onClick={toggleAllExp}
                className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 py-1 text-xs font-semibold text-[#12151C] transition-all active:scale-95 hover:border-[#1449B8] hover:text-[#1449B8]"
              >
                <ChevronsUpDown className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
                <span>
                  {allExpanded
                    ? lang === 'zh'
                      ? '收起至核心'
                      : 'Collapse'
                    : lang === 'zh'
                      ? '展开全部'
                      : 'Expand All'}
                </span>
              </button>
            </div>

            <div className="space-y-3.5">
              {EXPERIENCE_TIMELINE.map((exp, idx) => {
                const isOpen = Boolean(expandedIds[exp.id]);
                return (
                  <article
                    key={exp.id}
                    className={`rounded-[22px] border bg-white p-5 transition-all duration-[220ms] sm:p-6 ${
                      isOpen
                        ? 'border-[#C8D8EE] gallery-shadow'
                        : 'border-[#E6EDF6] hover:border-[#C8D8EE]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs tabular-nums">
                          <span className="font-semibold text-[#D4830A]">0{idx + 1}.</span>
                          <span className="font-semibold text-[#1449B8]">{exp.period}</span>
                          <span className="text-[#C8D8EE]" aria-hidden="true">·</span>
                          <span className="text-[#7D889B]">{t(exp.location, lang)}</span>
                        </div>
                        <h3 className="mt-1.5 text-base font-extrabold text-[#12151C] sm:text-lg">
                          {t(exp.company, lang)}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#1449B8] sm:text-sm">
                          {t(exp.role, lang)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExp(exp.id)}
                        aria-expanded={isOpen}
                        className={`inline-flex min-h-8 shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap transition-all active:scale-95 ${
                          isOpen
                            ? 'border-[#12151C] bg-[#12151C] text-white'
                            : 'border-[#DCE6F5] bg-[#F7FAFF] text-[#12151C] hover:border-[#1449B8] hover:text-[#1449B8]'
                        }`}
                      >
                        <span>
                          {isOpen ? (lang === 'zh' ? '收起' : 'Hide') : lang === 'zh' ? '展开' : 'More'}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <p className="mt-2.5 text-xs leading-[1.7] text-[#525D70] sm:text-sm">
                      {t(exp.summary, lang)}
                    </p>

                    {isOpen && (
                      <div className="animate-panel-settle mt-4 space-y-3 border-t border-[#E6EDF6] pt-4">
                        <ul className="space-y-2.5 text-xs leading-[1.72] text-[#12151C] sm:text-[13.5px]">
                          {exp.highlights.map((hl, hlIdx) => (
                            <li key={hl.en} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="pt-0.5 font-mono text-[11px] font-bold text-[#D4830A] tabular-nums"
                              >
                                0{hlIdx + 1}.
                              </span>
                              <span>{t(hl, lang)}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.agentFit && (
                          <p className="rounded-[14px] border border-[#DCE6F5] bg-[#F7FAFF] px-3.5 py-2.5 text-xs leading-[1.65] text-[#525D70]">
                            <span className="font-semibold text-[#1449B8]">
                              {lang === 'zh' ? 'AI 迁移 · ' : 'AI Transfer · '}
                            </span>
                            {t(exp.agentFit, lang)}
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>

            {/* Compact Collapsible Working English Summary (<150 Words) */}
            <div className="mt-4 overflow-hidden rounded-[20px] border border-[#DCE6F5] bg-[#F7FAFF]">
              <button
                type="button"
                onClick={() => setShowEnglishBio((prev) => !prev)}
                aria-expanded={showEnglishBio}
                className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1449B8]"
              >
                <span className="flex items-center gap-2 font-mono text-xs font-semibold text-[#1449B8]">
                  <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'zh'
                      ? '英文工作语言实证 · Working English Summary (138 words)'
                      : 'Working English Executive Summary (138 words)'}
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#1449B8] transition-transform duration-200 ${
                    showEnglishBio ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {showEnglishBio && (
                <div lang="en" className="animate-panel-settle border-t border-[#DCE6F5] bg-white px-5 py-4">
                  <p className="text-sm font-extrabold text-[#12151C]">
                    {ENGLISH_EXECUTIVE_SUMMARY.heading}
                  </p>
                  <p className="mt-2 text-xs leading-[1.75] text-[#525D70] sm:text-[13px]">
                    {ENGLISH_EXECUTIVE_SUMMARY.body}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
