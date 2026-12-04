import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { CANDIDATE, HERO_METRICS, ORIGINAL_URLS, UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { assetUrl, t } from '../utils/pmmCalculators';
import { ProgressiveImage } from './ProgressiveImage';

interface HeroSectionProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export function HeroSection({ lang, onLangChange }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [visualError, setVisualError] = useState(false);

  return (
    <section id="top" className="border-b border-white/10 bg-[#09090B] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-10 sm:px-6 lg:px-8 lg:pt-6 lg:pb-12">
        {/* Hero Utility Control Bar: Role Context + Bilingual Switch */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5">
          <p className="text-xs font-medium tracking-wide text-zinc-400 sm:text-sm">
            {t(UI_COPY.hero.kicker, lang)}
          </p>

          {/* Bilingual Toggle */}
          <div
            role="group"
            aria-label={lang === 'zh' ? '语言切换' : 'Language Switch'}
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.05] p-1"
          >
            <button
              type="button"
              onClick={() => onLangChange('zh')}
              aria-pressed={lang === 'zh'}
              className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                lang === 'zh'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-8 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                lang === 'en'
                  ? 'bg-white text-zinc-950'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Editorial Typographic Lead + Refined Compact Identity Row */}
        <div className="max-w-5xl">
          <div className="flex items-center gap-3.5">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-zinc-800">
              {!portraitError ? (
                <ProgressiveImage
                  src={assetUrl('/assets/portfolio/portrait.jpg')}
                  alt={lang === 'zh' ? '黄友情（Aurora）头像' : 'Portrait of Aurora Huang'}
                  darkSurface
                  priority
                  onError={() => setPortraitError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-xs font-semibold text-white">
                  AH
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {lang === 'zh'
                  ? `${CANDIDATE.nameZh} · Aurora`
                  : `${CANDIDATE.nameEn} (${CANDIDATE.nameZh})`}
              </p>
              <p className="text-xs text-zinc-400">
                {t(UI_COPY.hero.photoCaption, lang)} · {t(CANDIDATE.education.school, lang)}
              </p>
            </div>
          </div>

          <h1 className="mt-4 text-[clamp(2rem,3.6vw,3.15rem)] font-semibold leading-[1.16] tracking-tight text-white [text-wrap:balance]">
            {t(UI_COPY.hero.headline, lang)}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-[16.5px]">
            {t(UI_COPY.hero.lead, lang)}
          </p>

          {/* Single Dominant Primary Action + Quiet Secondary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3.5">
            <a
              href="#cases"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#vibe-lab"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/50 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>

            <a
              href={ORIGINAL_URLS.projects}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-zinc-400 whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
            >
              <span>{t(UI_COPY.hero.archiveCta, lang)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Obsidian Bento Proof Stage: Seamless Dark Engineering Visual + 2x2 Verified Outcomes */}
        <div
          aria-label={lang === 'zh' ? '产品视觉实绩与核心可验证成果' : 'Engineering Visual & Verified Outcomes'}
          className="mt-8 grid grid-cols-1 overflow-hidden rounded-2xl border border-white/12 bg-[#111114] lg:grid-cols-12"
        >
          {/* Left Stage: Seamless Dark-Ground M800 Exploded Hardware Visual */}
          <div className="relative flex min-h-[240px] flex-col justify-end overflow-hidden border-b border-white/10 bg-black lg:col-span-5 lg:min-h-[260px] lg:border-r lg:border-b-0">
            {!visualError ? (
              <ProgressiveImage
                src={assetUrl('/assets/portfolio/m800-exploded.webp')}
                alt={t(UI_COPY.hero.bentoCaptionTitle, lang)}
                darkSurface
                priority
                onError={() => setVisualError(true)}
                className="absolute inset-0 h-full w-full object-contain object-center px-3 pt-3 pb-16"
              />
            ) : (
              <div className="absolute inset-0 bg-black" />
            )}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/80 to-transparent"
            />
            <div className="relative z-10 p-5">
              <p className="text-xs font-semibold tracking-wide text-white">
                {t(UI_COPY.hero.bentoCaptionTitle, lang)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                {t(UI_COPY.hero.bentoCaptionSub, lang)}
              </p>
            </div>
          </div>

          {/* Right Stage: 2x2 Precision Metrics Grid */}
          <div className="grid grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:col-span-7">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label.en}
                className="flex flex-col justify-between bg-[#111114] p-5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                    0{idx + 1}.
                  </span>
                </div>
                <div className="mt-2">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-[26px]">
                    {t(metric.value, lang)}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100">
                    {t(metric.label, lang)}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {t(metric.context, lang)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
