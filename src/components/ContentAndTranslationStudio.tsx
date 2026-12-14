import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CONTENT_BLUEPRINT_NODES, TRANSLATION_CASES } from '../data/llmDefenseData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface ContentAndTranslationStudioProps {
  lang: Lang;
}

export function ContentAndTranslationStudio({ lang }: ContentAndTranslationStudioProps) {
  const [studioMode, setStudioMode] = useState<'q1' | 'q2'>('q1');
  const [q1Track, setQ1Track] = useState<'ai' | 'hardware'>('ai');
  const [activeTransId, setActiveTransId] = useState<string>(TRANSLATION_CASES[0].id);

  const activeTrans =
    TRANSLATION_CASES.find((item) => item.id === activeTransId) ?? TRANSLATION_CASES[0];

  return (
    <div className="gallery-shadow mt-8 overflow-hidden rounded-[26px] border border-[#E6EDF6] bg-white">
      {/* Unified Gallery Segmented Q1 / Q2 Switcher Bar */}
      <div className="flex flex-col gap-3 border-b border-[#E6EDF6] bg-[#F7FAFF] px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div
          role="tablist"
          aria-label={lang === 'zh' ? 'Q1 与 Q2 举证切换' : 'Switch Q1 and Q2 Proof'}
          className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={studioMode === 'q1'}
            onClick={() => setStudioMode('q1')}
            className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
              studioMode === 'q1'
                ? 'bg-[#12151C] text-white shadow-xs'
                : 'text-[#525D70] hover:text-[#12151C]'
            }`}
          >
            <span
              className={`font-mono tabular-nums ${
                studioMode === 'q1' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
              }`}
            >
              Q1
            </span>
            <span>{lang === 'zh' ? '内容增长结构 · 6,000万+ PV' : 'Content Engine · 60M+ PV'}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={studioMode === 'q2'}
            onClick={() => setStudioMode('q2')}
            className={`inline-flex min-h-9 items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
              studioMode === 'q2'
                ? 'bg-[#12151C] text-white shadow-xs'
                : 'text-[#525D70] hover:text-[#12151C]'
            }`}
          >
            <span
              className={`font-mono tabular-nums ${
                studioMode === 'q2' ? 'text-[#F0A52B]' : 'text-[#D4830A]'
              }`}
            >
              Q2
            </span>
            <span>{lang === 'zh' ? '卖点翻译对照 · +269.85%' : 'Value Translation · +269.85%'}</span>
          </button>
        </div>

        <p className="font-mono text-[11px] text-[#7D889B]">
          {studioMode === 'q1'
            ? lang === 'zh'
              ? '四步复用公式 · 支持对照实绩'
              : '4-Step Formula · Toggle Track Record'
            : lang === 'zh'
              ? '4 组真实案例 · 原始参数 → 用户承诺'
              : '4 Cases · Raw Spec → User Promise'}
        </p>
      </div>

      {/* Mode Q1: Hairline 4-Column Content Engine (Zero Card-in-Card Nesting) */}
      {studioMode === 'q1' ? (
        <div key="q1-panel" className="animate-panel-settle">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF6] px-5 py-4 sm:px-7">
            <h3 className="text-[15px] font-extrabold tracking-[-0.02em] text-[#12151C] sm:text-base">
              {q1Track === 'ai'
                ? lang === 'zh'
                  ? '直接复用至大模型产品：不追虚高播放，验收二创与首用'
                  : 'Direct Transfer to LLM Products: Optimize for Remixes & First-Try'
                : lang === 'zh'
                  ? '已验证实绩：A810 4K 影像联合营销（6,000 万+ PV / 首期 4K 销量第一）'
                  : 'Proven Track Record: A810 4K Campaign (60M+ PV / #1 4K Launch Sales)'}
            </h3>

            {/* Inline Track Segmented Toggle */}
            <div className="inline-flex items-center gap-0.5 rounded-full border border-[#DCE6F5] bg-[#F3F7FD] p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setQ1Track('ai')}
                className={`min-h-8 rounded-full px-3.5 py-1 font-semibold whitespace-nowrap transition-all duration-200 ${
                  q1Track === 'ai'
                    ? 'bg-[#1449B8] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                {lang === 'zh' ? 'AI 复用公式' : 'AI Formula'}
              </button>
              <button
                type="button"
                onClick={() => setQ1Track('hardware')}
                className={`min-h-8 rounded-full px-3.5 py-1 font-semibold whitespace-nowrap transition-all duration-200 ${
                  q1Track === 'hardware'
                    ? 'bg-[#12151C] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                {lang === 'zh' ? 'A810 实绩对照' : 'A810 Proof'}
              </button>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 divide-y divide-[#E6EDF6] transition-colors md:grid-cols-4 md:divide-x md:divide-y-0 ${
              q1Track === 'ai' ? 'bg-[#F7FAFF]/55' : 'bg-white'
            }`}
          >
            {CONTENT_BLUEPRINT_NODES.map((node, idx) => (
              <div
                key={node.step}
                className="flex flex-col justify-between px-5 py-5 sm:px-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.04em] tabular-nums">
                    <span className="text-[#D4830A]">{node.step}</span>
                    <span className="mx-1.5 text-[#C8D8EE]" aria-hidden="true">
                      ·
                    </span>
                    <span className={q1Track === 'ai' ? 'text-[#1449B8]' : 'text-[#525D70]'}>
                      {t(node.label, lang)}
                    </span>
                  </span>
                  {idx < CONTENT_BLUEPRINT_NODES.length - 1 && (
                    <ArrowRight
                      className="hidden h-3.5 w-3.5 text-[#B8C6DC] md:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="mt-2.5 text-[13.5px] font-semibold leading-[1.65] text-[#12151C]">
                  {t(q1Track === 'ai' ? node.aiValue : node.hardwareValue, lang)}
                </p>
              </div>
            ))}
          </div>

          {/* Crisp 1-Line Hands-On Matrix & Video Strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#E6EDF6] bg-[#F7FAFF]/70 px-5 py-3 text-xs text-[#525D70] sm:px-7">
            <span className="font-semibold text-[#12151C]">
              {lang === 'zh' ? '同步动手实绩' : 'Hands-On Proof'}
            </span>
            <span aria-hidden="true" className="text-[#C8D8EE]">/</span>
            <span>{lang === 'zh' ? '抖音 · 小红书 · 微博 · 公众号官号矩阵' : '4 Official Matrices + BGC'}</span>
            <span aria-hidden="true" className="text-[#C8D8EE]">·</span>
            <span className="font-mono font-medium text-[#12151C] tabular-nums">
              {lang === 'zh' ? 'M800 400万+ PV' : 'M800 4M+ PV'}
            </span>
            <span aria-hidden="true" className="text-[#C8D8EE]">·</span>
            <span className="font-mono font-medium text-[#12151C] tabular-nums">
              {lang === 'zh' ? 'MaiX IP 19.6万声量' : 'MaiX IP 196K Buzz'}
            </span>
            <span aria-hidden="true" className="text-[#C8D8EE]">·</span>
            <span className="font-semibold text-[#1449B8]">
              {lang === 'zh' ? '17 支音视频成片 / 30+ TVC 脚本跟组' : '17 Films / 30+ TVC Pitches'}
            </span>
          </div>
        </div>
      ) : (
        /* Mode Q2: Hairline Before / After Value Translation Studio */
        <div key="q2-panel" className="animate-panel-settle">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EDF6] px-5 py-3.5 sm:px-7">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#DCE6F5] bg-[#F3F7FD] p-1">
              {TRANSLATION_CASES.map((item) => {
                const isSelected = item.id === activeTrans.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTransId(item.id)}
                    className={`inline-flex min-h-8 items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                      isSelected
                        ? 'bg-[#1449B8] text-white'
                        : 'text-[#525D70] hover:bg-white hover:text-[#12151C]'
                    }`}
                  >
                    <span className="font-mono opacity-80 tabular-nums">{item.num}</span>
                    <span>{t(item.tag, lang)}</span>
                  </button>
                );
              })}
            </div>
            <p className="font-mono text-xs font-bold text-[#1449B8] tabular-nums">
              {t(activeTrans.resultBadge, lang)}
            </p>
          </div>

          <div
            key={activeTrans.id}
            className="animate-panel-settle grid grid-cols-1 divide-y divide-[#E6EDF6] lg:grid-cols-12 lg:divide-x lg:divide-y-0"
          >
            <div className="bg-[#F7FAFF]/80 p-5 sm:p-7 lg:col-span-5">
              <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#7D889B]">
                {lang === 'zh' ? 'BEFORE · 原始技术参数' : 'BEFORE · RAW SPEC'}
              </p>
              <p className="mt-2.5 text-sm leading-[1.72] text-[#525D70]">
                {t(activeTrans.rawSpec, lang)}
              </p>
            </div>

            <div className="bg-white p-5 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#1449B8]">
                  {lang === 'zh' ? 'AFTER · 用户 3 秒看懂的承诺' : 'AFTER · 3-SECOND USER PROMISE'}
                </p>
                <ArrowRight className="h-3.5 w-3.5 text-[#D4830A]" aria-hidden="true" />
              </div>
              <p className="mt-2.5 text-lg font-extrabold leading-[1.42] tracking-[-0.02em] text-[#12151C] sm:text-xl">
                {t(activeTrans.humanPromise, lang)}
              </p>
              <p className="mt-3 flex items-center gap-2 border-t border-[#E6EDF6] pt-3 text-xs font-medium text-[#525D70]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1449B8]" aria-hidden="true" />
                <span>{t(activeTrans.resultDetail, lang)}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
