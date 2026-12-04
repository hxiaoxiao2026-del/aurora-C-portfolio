import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { OPERATING_PHASES, UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface PlaybookSectionProps {
  lang: Lang;
}

export function PlaybookSection({ lang }: PlaybookSectionProps) {
  const [activePhaseId, setActivePhaseId] = useState<string>(OPERATING_PHASES[0].id);
  const tablistRef = useRef<HTMLDivElement | null>(null);

  const selectPhaseWithScrollGuard = (nextId: string) => {
    setActivePhaseId(nextId);
    const rect = tablistRef.current?.getBoundingClientRect();
    if (rect && rect.top < 72) {
      tablistRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeIndex = Math.max(
    0,
    OPERATING_PHASES.findIndex((phase) => phase.id === activePhaseId),
  );
  const activePhase = OPERATING_PHASES[activeIndex] ?? OPERATING_PHASES[0];
  const nextPhase = OPERATING_PHASES[(activeIndex + 1) % OPERATING_PHASES.length];

  const handlePhaseKeyDown = (event: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const target = OPERATING_PHASES[(idx + 1) % OPERATING_PHASES.length];
      setActivePhaseId(target.id);
      document.getElementById(`phase-tab-${target.id}`)?.focus();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const target = OPERATING_PHASES[(idx - 1 + OPERATING_PHASES.length) % OPERATING_PHASES.length];
      setActivePhaseId(target.id);
      document.getElementById(`phase-tab-${target.id}`)?.focus();
    }
  };

  return (
    <section id="playbook" className="scroll-mt-20 border-b border-zinc-200 bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              {lang === 'zh'
                ? '面向阶跃星辰 · Personal Agent 产品营销落地方法'
                : 'Built for StepFun · Personal Agent Product Marketing Playbook'}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 [text-wrap:balance] sm:text-3xl">
              {t(UI_COPY.sections.pillarsHeading, lang)}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600">
              {t(UI_COPY.sections.pillarsSub, lang)}
            </p>
          </div>
          <p className="font-mono text-xs text-zinc-500 whitespace-nowrap shrink-0 tabular-nums">
            {lang === 'zh' ? '01 — 04 · 支持点击与方向键切换' : '01 — 04 · Click or Arrow Keys'}
          </p>
        </div>

        {/* 4-Phase Interactive Selector */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={lang === 'zh' ? '产品营销四步操盘体系' : '4-Phase Product Marketing Playbook'}
          className="mt-10 grid scroll-mt-24 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {OPERATING_PHASES.map((phase, idx) => {
            const isSelected = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                role="tab"
                id={`phase-tab-${phase.id}`}
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`phase-panel-${phase.id}`}
                onClick={() => setActivePhaseId(phase.id)}
                onKeyDown={(e) => handlePhaseKeyDown(e, idx)}
                className={`flex flex-col items-start rounded-xl border p-5 text-left transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  isSelected
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-[#FAFAFA] text-zinc-900 hover:border-zinc-400 hover:bg-white'
                }`}
              >
                <span
                  className={`font-mono text-xs font-medium tabular-nums ${
                    isSelected ? 'text-zinc-300' : 'text-[#1D4ED8]'
                  }`}
                >
                  {phase.num}.
                </span>
                <span className="mt-2 text-base font-semibold leading-snug">
                  {t(phase.title, lang)}
                </span>
                <span
                  className={`mt-1.5 text-xs leading-relaxed ${
                    isSelected ? 'text-zinc-300' : 'text-zinc-500'
                  }`}
                >
                  {t(phase.subtitle, lang)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel: Hardware Proven Proof <-> Personal Agent Execution */}
        <div
          role="tabpanel"
          id={`phase-panel-${activePhase.id}`}
          aria-labelledby={`phase-tab-${activePhase.id}`}
          className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA]"
        >
          <div key={activePhase.id} className="animate-panel-settle p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  {activePhase.num}. {t(activePhase.subtitle, lang)}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-950">
                  {t(activePhase.title, lang)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                  {t(activePhase.principle, lang)}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 border-t border-zinc-200 pt-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-zinc-500">
                      {lang === 'zh' ? '过往已验证实绩（小米生态链 / 70mai）' : 'Proven Track Record (Xiaomi / 70mai)'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-700">
                      {t(activePhase.hardwareProof, lang)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-950">
                      {lang === 'zh' ? '阶跃 Personal Agent 直接落地打法' : 'Direct StepFun Personal Agent Execution'}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-800">
                      {t(activePhase.agentPlaybook, lang)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-zinc-200 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    {lang === 'zh' ? '入职后该阶段标准交付物' : 'Standard Phase Deliverables'}
                  </p>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700">
                    {activePhase.deliverables.map((item, idx) => (
                      <li key={item.en} className="flex gap-3">
                        <span className="pt-0.5 font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{t(item, lang)}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {activePhase.jdAlignment && (
                  <div className="mt-6 border-t border-zinc-200 pt-4">
                    <p className="text-[11px] font-semibold text-zinc-500">
                      {lang === 'zh' ? '对应用人部门核心考核点' : 'Hiring Team Core Competency'}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-800">
                      {t(activePhase.jdAlignment, lang)}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Sequential Progression Footer */}
          <div className="flex items-center justify-between gap-3 border-t border-zinc-200 bg-white px-6 py-3.5 sm:px-8">
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              {activePhase.num} / 0{OPERATING_PHASES.length}
            </span>
            <button
              type="button"
              onClick={() => selectPhaseWithScrollGuard(nextPhase.id)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-zinc-700 whitespace-nowrap transition-colors active:scale-[0.985] hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <span>
                {lang === 'zh' ? '下一阶段：' : 'Next Phase: '}
                {nextPhase.num}. {t(nextPhase.title, lang)}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
