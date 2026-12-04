import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { CaseStudy, Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  allStudies: CaseStudy[];
  lang: Lang;
  onSelectCase: (study: CaseStudy) => void;
  onClose: () => void;
}

export function CaseStudyModal({
  study,
  allStudies,
  lang,
  onSelectCase,
  onClose,
}: CaseStudyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const currentIdx = study ? allStudies.findIndex((item) => item.id === study.id) : -1;
  const prevStudy =
    currentIdx >= 0
      ? allStudies[(currentIdx - 1 + allStudies.length) % allStudies.length]
      : null;
  const nextStudy =
    currentIdx >= 0 ? allStudies[(currentIdx + 1) % allStudies.length] : null;

  useEffect(() => {
    if (!study) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && nextStudy) {
        event.preventDefault();
        onSelectCase(nextStudy);
      } else if (event.key === 'ArrowLeft' && prevStudy) {
        event.preventDefault();
        onSelectCase(prevStudy);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose, onSelectCase, prevStudy, nextStudy]);

  useEffect(() => {
    if (!study) return;
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    setScrollProgress(0);
  }, [study?.id]);

  if (!study) return null;

  const handleBodyScroll = () => {
    const el = scrollBodyRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-settle relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
        {/* Sticky Modal Header + Reading Progress Hairline */}
        <div className="relative flex items-start justify-between gap-4 border-b border-zinc-200 bg-white px-6 py-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-zinc-500">
              <span className="font-mono font-medium text-[#1D4ED8]">{study.index}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.category, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.timeframe, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.company, lang)}</span>
            </div>
            <h2
              id="case-modal-title"
              className="mt-2 text-lg font-semibold leading-snug text-zinc-950 sm:text-2xl"
            >
              {t(study.title, lang)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭案例详情' : 'Close case study'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-950 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-transparent"
          >
            <div
              className="h-full w-full origin-left bg-[#1D4ED8] transition-transform duration-100 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>

        {/* Scrollable Case Body */}
        <div
          ref={scrollBodyRef}
          onScroll={handleBodyScroll}
          className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8"
        >
          {/* Metrics Bar */}
          <div className="grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label.en}>
                <p className="font-mono text-xl font-semibold text-zinc-950 tabular-nums">
                  {t(m.value, lang)}
                </p>
                <p className="mt-1 text-xs text-zinc-600">{t(m.label, lang)}</p>
              </div>
            ))}
          </div>

          {/* Background, Role & Challenge */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '01. 项目背景与目标' : '01. Context & Goal'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {t(study.deepDive.background, lang)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '02. 个人角色与负责范围' : '02. Role & Ownership'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {t(study.deepDive.roleAndScope, lang)}
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-7 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '03. 核心难点与约束' : '03. Core Constraints'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {t(study.deepDive.challenge, lang)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '04. 定位策略与表达取舍' : '04. Positioning & Messaging Strategy'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {t(study.deepDive.positioningStrategy, lang)}
              </p>
            </div>
          </div>

          {/* Execution Steps */}
          <div className="mt-7 border-t border-zinc-200 pt-7">
            <h3 className="text-sm font-semibold text-zinc-950">
              {lang === 'zh' ? '05. 关键执行与协作过程' : '05. Execution Cadence'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {study.deepDive.executionSteps.map((step) => (
                <div
                  key={step.stage.en}
                  className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4"
                >
                  <p className="text-xs font-semibold text-zinc-900">{t(step.stage, lang)}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">
                    {t(step.detail, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-Diagnosis Table (A810 highlight: Can Demo vs Can Promise) */}
          {study.deepDive.diagnosis && study.deepDive.diagnosis.length > 0 && (
            <div className="mt-7 border-t border-zinc-200 pt-7">
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh'
                  ? '06. 「能演示 vs 能承诺」跨模块复盘诊断'
                  : '06. "Can Demo vs. Can Promise" Cross-Diagnosis'}
              </h3>
              <div className="mt-4 overflow-x-auto rounded-xl border border-zinc-200">
                <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-xs font-medium text-zinc-600">
                      <th className="px-4 py-3">{lang === 'zh' ? '诊断维度' : 'Dimension'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '原宣传 / 演示口径' : 'Original Demo Claim'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '真实用户摩擦 / 边界' : 'Real Friction / Boundary'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '迭代建议' : 'Actionable Fix'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white">
                    {study.deepDive.diagnosis.map((row) => (
                      <tr key={row.dimension.en} className="align-top">
                        <td className="px-4 py-3 font-medium text-zinc-950 whitespace-nowrap">
                          {t(row.dimension, lang)}
                        </td>
                        <td className="px-4 py-3 text-zinc-600">{t(row.demoClaim, lang)}</td>
                        <td className="px-4 py-3 text-zinc-700">{t(row.promiseBoundary, lang)}</td>
                        <td className="px-4 py-3 text-zinc-900">{t(row.action, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Outcomes, Reflection & Honest Open Gaps */}
          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-zinc-200 pt-7 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '已验证结果' : 'Verified Outcomes'}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-zinc-700">
                {study.deepDive.outcomes.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-950" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-zinc-950">
                {lang === 'zh' ? '迁移到 AI Personal Agent 的思考' : 'Transferable AI Product Marketing Reflection'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {t(study.deepDive.reflection, lang)}
              </p>
            </div>
          </div>

          {/* Measurement Framework & Direct Original Site Links */}
          <div className="mt-7 grid grid-cols-1 gap-5 rounded-xl border border-zinc-200 bg-zinc-50 p-5 md:grid-cols-12">
            <div className="md:col-span-8">
              <h3 className="text-xs font-semibold text-zinc-900">
                {lang === 'zh' ? '关键数据指标与持续验证框架' : 'Measurement & Ongoing Validation'}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-zinc-600">
                {study.deepDive.measurementFocus.map((item) => (
                  <li key={item.en}>{t(item, lang)}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between border-t border-zinc-200 pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <p className="text-xs font-semibold text-zinc-900">
                {lang === 'zh' ? '延伸查阅原始物料' : 'Explore Original Visuals'}
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {study.originalLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-950 hover:text-[#1D4ED8]"
                  >
                    <span>{t(link.label, lang)}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sequential Case Switcher Footer */}
        {prevStudy && nextStudy && allStudies.length > 1 && (
          <div className="flex items-center justify-between gap-3 border-t border-zinc-200 bg-[#FAFAFA] px-6 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectCase(prevStudy)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-950 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {lang === 'zh'
                  ? `上一个案例 (${prevStudy.index})`
                  : `Previous (${prevStudy.index})`}
              </span>
            </button>

            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')} / {String(allStudies.length).padStart(2, '0')}
              <span className="ml-2.5 hidden text-zinc-400 sm:inline">
                {lang === 'zh' ? '· ←/→ 切换 · ESC 关闭' : '· ←/→ Switch · ESC Close'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => onSelectCase(nextStudy)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span className="whitespace-nowrap">
                {lang === 'zh'
                  ? `下一个案例 (${nextStudy.index})`
                  : `Next Case (${nextStudy.index})`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
