import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  CANDIDATE,
  EXPERIENCE_TIMELINE,
  SECONDARY_WORKS,
  UI_COPY,
} from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';
import { ProgressiveImage } from './ProgressiveImage';

interface ArchiveAndExperienceProps {
  lang: Lang;
}

export function ArchiveAndExperience({ lang }: ArchiveAndExperienceProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    '70mai': true,
    shundong: true,
    frontop: false,
  });
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const toggleExp = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Secondary Selected Work (Restrained, never dilutes the 3 flagship cases) */}
      <section className="border-b border-zinc-200 bg-[#FAFAFA] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              {t(UI_COPY.sections.archiveHeading, lang)}
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              {t(UI_COPY.sections.archiveSub, lang)}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SECONDARY_WORKS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors duration-200 hover:border-zinc-300"
              >
                {item.image && !failedThumbs[item.id] ? (
                  item.imageFit === 'poster' ? (
                    <div
                      className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-zinc-200 p-2.5 sm:p-3 ${
                        item.imageBgClass ?? 'bg-zinc-950'
                      }`}
                    >
                      <ProgressiveImage
                        src={item.image}
                        alt=""
                        ariaHidden
                        darkSurface
                        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl brightness-75"
                      />
                      <ProgressiveImage
                        src={item.image}
                        alt={item.imageAlt ? t(item.imageAlt, lang) : t(item.title, lang)}
                        darkSurface
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="relative z-10 h-full w-auto max-w-full rounded-md object-contain shadow-xl ring-1 ring-white/20"
                      />
                    </div>
                  ) : (
                    <div
                      className={`relative aspect-[16/9] w-full overflow-hidden border-b border-zinc-200 ${
                        item.imageBgClass ?? 'bg-zinc-950'
                      }`}
                    >
                      <ProgressiveImage
                        src={item.image}
                        alt={item.imageAlt ? t(item.imageAlt, lang) : t(item.title, lang)}
                        darkSurface={item.imageBgClass !== 'bg-white'}
                        onError={() =>
                          setFailedThumbs((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                          item.imageFit === 'contain'
                            ? 'object-contain'
                            : `object-cover ${item.imagePosition ?? 'object-center'}`
                        }`}
                      />
                    </div>
                  )
                ) : (
                  <div className="flex aspect-[16/9] w-full flex-col justify-between border-b border-zinc-200 bg-[#09090B] p-6 text-white">
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-400 tabular-nums">
                      <span>BW500 · S-TIER SYNC</span>
                      <span>{item.year}</span>
                    </div>
                    <div>
                      <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
                        {lang === 'zh' ? '4 项目并发 · 提前 1 个月交付' : '4 Concurrent Launches · 1 Mo Early'}
                      </p>
                      <p className="mt-1.5 text-xs text-zinc-400">
                        {lang === 'zh'
                          ? '国内天猫众筹 + 海外同步首发 · 供应商受阻紧急切换破局'
                          : 'Tmall Crowdfunding + Global Launch · Strategic Vendor Recovery'}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
                      <span className="font-mono tabular-nums">{item.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(item.role, lang)}</span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-zinc-950">
                      {t(item.title, lang)}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {t(item.outcome, lang)}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-zinc-100 pt-4">
                    {item.originalLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-700 underline-offset-4 transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        <span>{t(link.label, lang)}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education Timeline (Upgraded for Personal Agent Product Marketing Role Fit) */}
      <section id="experience" className="scroll-mt-20 border-b border-zinc-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                {lang === 'zh'
                  ? '履历与岗位匹配度 · 8 年消费科技 × 4A × AI 实战'
                  : 'Role Alignment · 8+ Yrs Consumer Tech × 4A × AI Prototyping'}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                {t(UI_COPY.sections.experienceHeading, lang)}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-600">
                {t(UI_COPY.sections.experienceSub, lang)}
              </p>
            </div>
            <p className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
              {lang === 'zh' ? '上海全职 · 中英双语工作' : 'Shanghai Full-Time · Bilingual CN/EN'}
            </p>
          </div>

          {/* 4-Column Role-Fit Snapshot Strip (Hairline Grid, Zero Pills) */}
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01.',
                metric: lang === 'zh' ? '8 年复合经验' : '8+ Yrs Track',
                label: lang === 'zh' ? '5 年小米生态链 + 3 年 4A / 影视' : '5 yrs Xiaomi Eco + 3 yrs 4A/Film',
                fit: lang === 'zh' ? '兼顾商业落地与高审美叙事' : 'Commercial rigor + creative taste',
              },
              {
                num: '02.',
                metric: lang === 'zh' ? '11 款 S 级首发' : '11 S-Tier GTM',
                label: lang === 'zh' ? '多 SKU 分层 · 海内外同步交付' : 'Multi-SKU tiering & global sync',
                fit: lang === 'zh' ? '直接迁移至 Agent 发版与订阅分层' : 'Maps to Agent launch & Pro tiers',
              },
              {
                num: '03.',
                metric: lang === 'zh' ? 'Vibe Coding' : 'Vibe Coding',
                label: lang === 'zh' ? 'Cursor / Claude / Codex 独立上线' : 'Solo web shipping in days',
                fit: lang === 'zh' ? '天级交付交互页与任务结果原型' : 'Day-level interactive landing pages',
              },
              {
                num: '04.',
                metric: lang === 'zh' ? '211 前 10%' : 'Top 10% (211)',
                label: lang === 'zh' ? 'GPA 3.6/4.0 · 6 项国家级荣誉' : 'GPA 3.6/4.0 · 6 National Honors',
                fit: lang === 'zh' ? '英语工作语言 · 追踪全球 AI 演进' : 'English fluency for global AI research',
              },
            ].map((item) => (
              <div key={item.num} className="bg-[#FAFAFA] p-5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                    {item.num}
                  </span>
                  <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                    {item.metric}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-zinc-900">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.fit}</p>
              </div>
            ))}
          </div>

          {/* Career Timeline */}
          <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
            {EXPERIENCE_TIMELINE.map((exp, idx) => {
              const isOpen = Boolean(expandedIds[exp.id]);
              return (
                <article key={exp.id} className="py-7">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <p className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">
                        0{idx + 1}. {t(exp.location, lang)}
                      </p>
                      {exp.keyMetrics && (
                        <p className="mt-3 border-t border-zinc-200/80 pt-3 text-xs leading-relaxed text-zinc-600">
                          {t(exp.keyMetrics, lang)}
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-9">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                            {t(exp.company, lang)}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-[#1D4ED8]">
                            {t(exp.role, lang)}
                          </p>
                          {exp.roleFocus && (
                            <p className="mt-1.5 text-xs text-zinc-500">
                              {t(exp.roleFocus, lang)}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleExp(exp.id)}
                          aria-expanded={isOpen}
                          aria-label={
                            isOpen
                              ? lang === 'zh'
                                ? `收起 ${t(exp.company, lang)} 详情`
                                : `Collapse ${t(exp.company, lang)} details`
                              : lang === 'zh'
                                ? `展开 ${t(exp.company, lang)} 详情`
                                : `Expand ${t(exp.company, lang)} details`
                          }
                          className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-900 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                        >
                          <span>
                            {isOpen
                              ? lang === 'zh'
                                ? '收起'
                                : 'Hide'
                              : lang === 'zh'
                                ? '展开成果'
                                : 'Details'}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {t(exp.summary, lang)}
                      </p>

                      {isOpen && (
                        <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4">
                          <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-700">
                            {exp.highlights.map((hl) => (
                              <li key={hl.en} className="flex gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                                />
                                <span>{t(hl, lang)}</span>
                              </li>
                            ))}
                          </ul>

                          {exp.agentFit && (
                            <div className="rounded-xl border border-zinc-200 bg-[#FAFAFA] px-4 py-3">
                              <p className="text-xs leading-relaxed text-zinc-700">
                                <span className="font-semibold text-zinc-950">
                                  {lang === 'zh' ? '阶跃岗位能力映射 · ' : 'StepFun Role Transfer · '}
                                </span>
                                {t(exp.agentFit, lang)}
                              </p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Upgraded 2-Column Education & Role Readiness Architectural Block */}
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 lg:grid-cols-12">
            {/* Left: Education */}
            <div className="bg-[#FAFAFA] p-6 lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                  {lang === 'zh' ? '教育背景 · 本科学历' : 'Education · Bachelor Degree'}
                </p>
                <p className="font-mono text-xs font-medium text-zinc-500 tabular-nums">
                  {CANDIDATE.education.period}
                </p>
              </div>
              <h3 className="mt-2.5 text-lg font-semibold text-zinc-950">
                {t(CANDIDATE.education.school, lang)} · {t(CANDIDATE.education.degree, lang)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                {t(CANDIDATE.education.honors, lang)}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-500">
                {lang === 'zh'
                  ? '系统受训于消费者行为洞察、整合营销传播与品牌创意策略，夯实从调研归纳到大众克制表达的专业基本功。'
                  : 'Trained in consumer behavior research, integrated marketing communication, and brand strategy—building disciplined clarity from insight to public messaging.'}
              </p>
            </div>

            {/* Right: Role Readiness & AI Stack */}
            <div className="bg-[#FAFAFA] p-6 lg:col-span-5">
              <p className="font-mono text-xs font-medium text-zinc-500">
                {lang === 'zh' ? '岗位就绪度与能力配置' : 'Role Readiness & Toolkit'}
              </p>
              <dl className="mt-3 space-y-3 text-xs">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-semibold text-zinc-900">
                    {lang === 'zh' ? '工作语言' : 'Languages'}
                  </dt>
                  <dd className="col-span-8 leading-relaxed text-zinc-600">
                    {lang === 'zh'
                      ? '中英双语（英语可作工作语言，持续研读海外 AI 产品与评测）'
                      : 'Native Mandarin · Working-fluency English for global AI benchmarking'}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2 border-t border-zinc-200/70 pt-3">
                  <dt className="col-span-4 font-semibold text-zinc-900">
                    {lang === 'zh' ? 'AI 实战栈' : 'AI Toolkit'}
                  </dt>
                  <dd className="col-span-8 leading-relaxed text-zinc-600">
                    {lang === 'zh'
                      ? 'Cursor / Claude / Codex / Gemini · 独立交付交互网页、原型与多模态演示'
                      : 'Cursor / Claude / Codex / Gemini · Solo interactive web & multimodal demos'}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2 border-t border-zinc-200/70 pt-3">
                  <dt className="col-span-4 font-semibold text-zinc-900">
                    {lang === 'zh' ? '工作地点' : 'Location'}
                  </dt>
                  <dd className="col-span-8 leading-relaxed text-zinc-600">
                    {lang === 'zh'
                      ? '常驻上海 · 现场面试可实时演示交互原型与完整上市原稿'
                      : 'Based in Shanghai · Live prototypes & original GTM decks ready for review'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
