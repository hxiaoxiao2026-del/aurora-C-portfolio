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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12151C]/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-settle relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-[#DCE6F5] bg-white shadow-[0_32px_72px_-24px_rgba(20,56,128,0.28)]">
        {/* Sticky Modal Header + Blue-to-Amber Reading Progress Hairline */}
        <div className="relative flex items-start justify-between gap-4 border-b border-[#E6EDF6] bg-white px-6 py-5 sm:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#7D889B]">
              <span className="font-mono font-bold text-[#D4830A] tabular-nums">{study.index}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.category, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.timeframe, lang)}</span>
              <span aria-hidden="true">·</span>
              <span>{t(study.company, lang)}</span>
            </div>
            <h2
              id="case-modal-title"
              className="mt-2 text-lg font-extrabold leading-snug tracking-[-0.025em] text-[#12151C] sm:text-2xl"
            >
              {t(study.title, lang)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭案例详情' : 'Close case study'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE6F5] bg-white text-[#525D70] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden bg-transparent"
          >
            <div
              className="h-full w-full origin-left bg-gradient-to-r from-[#1449B8] to-[#D4830A] transition-transform duration-100 ease-out"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </div>

        {/* Scrollable Case Body */}
        <div
          ref={scrollBodyRef}
          onScroll={handleBodyScroll}
          className="editorial-scroll overflow-y-auto px-6 py-6 sm:px-8 sm:py-8"
        >
          {/* Metrics Bar */}
          <div className="grid grid-cols-1 gap-4 rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div key={m.label.en}>
                <p className="font-mono text-xl font-bold text-[#1449B8] tabular-nums">
                  {t(m.value, lang)}
                </p>
                <p className="mt-1 text-xs text-[#525D70]">{t(m.label, lang)}</p>
              </div>
            ))}
          </div>

          {/* Background, Role & Challenge */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                <span className="mr-1.5 font-mono text-[#D4830A]">01</span>
                {lang === 'zh' ? '项目背景与目标' : 'Context & Goal'}
              </h3>
              <p className="mt-2 text-sm leading-[1.76] text-[#525D70]">
                {t(study.deepDive.background, lang)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                <span className="mr-1.5 font-mono text-[#D4830A]">02</span>
                {lang === 'zh' ? '个人角色与负责范围' : 'Role & Ownership'}
              </h3>
              <p className="mt-2 text-sm leading-[1.76] text-[#525D70]">
                {t(study.deepDive.roleAndScope, lang)}
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E6EDF6] pt-7 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                <span className="mr-1.5 font-mono text-[#D4830A]">03</span>
                {lang === 'zh' ? '核心难点与约束' : 'Core Constraints'}
              </h3>
              <p className="mt-2 text-sm leading-[1.76] text-[#525D70]">
                {t(study.deepDive.challenge, lang)}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                <span className="mr-1.5 font-mono text-[#D4830A]">04</span>
                {lang === 'zh' ? '定位策略与表达取舍' : 'Positioning & Messaging Strategy'}
              </h3>
              <p className="mt-2 text-sm leading-[1.76] text-[#525D70]">
                {t(study.deepDive.positioningStrategy, lang)}
              </p>
            </div>
          </div>

          {/* Execution Steps */}
          <div className="mt-7 border-t border-[#E6EDF6] pt-7">
            <h3 className="text-sm font-bold text-[#12151C]">
              <span className="mr-1.5 font-mono text-[#D4830A]">05</span>
              {lang === 'zh' ? '关键执行与协作过程' : 'Execution Cadence'}
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {study.deepDive.executionSteps.map((step) => (
                <div
                  key={step.stage.en}
                  className="rounded-[18px] border border-[#E6EDF6] bg-[#F7FAFF] p-4"
                >
                  <p className="text-xs font-bold text-[#1449B8]">{t(step.stage, lang)}</p>
                  <p className="mt-1.5 text-sm leading-[1.72] text-[#525D70]">
                    {t(step.detail, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-Diagnosis Table (Desktop Table + Mobile Stacked Cards <768px) */}
          {study.deepDive.diagnosis && study.deepDive.diagnosis.length > 0 && (
            <div className="mt-7 border-t border-[#E6EDF6] pt-7">
              <h3 className="text-sm font-bold text-[#12151C]">
                <span className="mr-1.5 font-mono text-[#D4830A]">06</span>
                {lang === 'zh'
                  ? '「能演示 vs 能承诺」跨模块复盘诊断'
                  : '"Can Demo vs. Can Promise" Cross-Diagnosis'}
              </h3>

              {/* Desktop 4-Col Table */}
              <div className="mt-4 hidden overflow-hidden rounded-[18px] border border-[#E6EDF6] md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6EDF6] bg-[#F7FAFF] text-xs font-semibold text-[#525D70]">
                      <th className="px-4 py-3">{lang === 'zh' ? '诊断维度' : 'Dimension'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '原宣传 / 演示口径' : 'Original Demo Claim'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '真实用户摩擦 / 边界' : 'Real Friction / Boundary'}</th>
                      <th className="px-4 py-3">{lang === 'zh' ? '迭代建议' : 'Actionable Fix'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EDF6] bg-white">
                    {study.deepDive.diagnosis.map((row) => (
                      <tr key={row.dimension.en} className="align-top hover:bg-[#F7FAFF]/60">
                        <td className="px-4 py-3 font-bold text-[#12151C] whitespace-nowrap">
                          {t(row.dimension, lang)}
                        </td>
                        <td className="px-4 py-3 text-[#525D70]">{t(row.demoClaim, lang)}</td>
                        <td className="px-4 py-3 text-[#525D70]">{t(row.promiseBoundary, lang)}</td>
                        <td className="px-4 py-3 font-medium text-[#1449B8]">{t(row.action, lang)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards (<768px) */}
              <div className="mt-4 space-y-3 md:hidden">
                {study.deepDive.diagnosis.map((row) => (
                  <div
                    key={row.dimension.en}
                    className="rounded-[16px] border border-[#E6EDF6] bg-[#F7FAFF] p-4 space-y-2 text-xs"
                  >
                    <p className="font-bold text-[#12151C]">{t(row.dimension, lang)}</p>
                    <p className="text-[#525D70]">
                      <strong className="text-[#7D889B]">
                        {lang === 'zh' ? '原口径：' : 'Demo: '}
                      </strong>
                      {t(row.demoClaim, lang)}
                    </p>
                    <p className="text-[#525D70]">
                      <strong className="text-[#D4830A]">
                        {lang === 'zh' ? '真实摩擦：' : 'Friction: '}
                      </strong>
                      {t(row.promiseBoundary, lang)}
                    </p>
                    <p className="font-medium text-[#1449B8]">
                      <strong>{lang === 'zh' ? '迭代建议：' : 'Fix: '}</strong>
                      {t(row.action, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Outcomes & Reflection */}
          <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E6EDF6] pt-7 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                {lang === 'zh' ? '已验证结果' : 'Verified Outcomes'}
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm leading-[1.74] text-[#525D70]">
                {study.deepDive.outcomes.map((item) => (
                  <li key={item.en} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1449B8]" />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#12151C]">
                {lang === 'zh' ? '迁移到大模型产品营销的思考' : 'Transferable LLM Product Marketing Reflection'}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.76] text-[#525D70]">
                {t(study.deepDive.reflection, lang)}
              </p>
            </div>
          </div>

          {/* Measurement Framework & Direct Original Site Links */}
          <div className="mt-7 grid grid-cols-1 gap-5 rounded-[20px] border border-[#E6EDF6] bg-[#F7FAFF] p-5 md:grid-cols-12">
            <div className="md:col-span-8">
              <h3 className="text-xs font-bold text-[#12151C]">
                {lang === 'zh' ? '关键数据指标与持续验证框架' : 'Measurement & Ongoing Validation'}
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-[1.7] text-[#525D70]">
                {study.deepDive.measurementFocus.map((item) => (
                  <li key={item.en}>{t(item, lang)}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between border-t border-[#E6EDF6] pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
              <p className="text-xs font-bold text-[#12151C]">
                {lang === 'zh' ? '延伸查阅原始物料' : 'Explore Original Visuals'}
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {study.originalLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between rounded-full border border-[#DCE6F5] bg-white px-3.5 py-2 text-xs font-medium text-[#12151C] transition-colors hover:border-[#1449B8] hover:text-[#1449B8]"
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
          <div className="flex items-center justify-between gap-3 border-t border-[#E6EDF6] bg-[#F7FAFF] px-6 py-3.5 sm:px-8">
            <button
              type="button"
              onClick={() => onSelectCase(prevStudy)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#525D70] transition-colors hover:border-[#1449B8] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="whitespace-nowrap">
                {lang === 'zh'
                  ? `上一个案例 (${prevStudy.index})`
                  : `Previous (${prevStudy.index})`}
              </span>
            </button>

            <span className="font-mono text-xs text-[#7D889B] tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')} / {String(allStudies.length).padStart(2, '0')}
              <span className="ml-2.5 hidden text-[#7D889B] sm:inline">
                {lang === 'zh' ? '· ←/→ 切换 · ESC 关闭' : '· ←/→ Switch · ESC Close'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => onSelectCase(nextStudy)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#12151C] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]"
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
