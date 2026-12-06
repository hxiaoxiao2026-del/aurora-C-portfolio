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
      <div className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:px-8 lg:pt-7 lg:pb-14">
        {/* Top Utility Hairline Bar: Role Context + Bilingual Segmented Control */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <p className="font-mono text-xs tracking-tight text-zinc-400">
            {t(UI_COPY.hero.kicker, lang)}
          </p>

          <div
            role="group"
            aria-label={lang === 'zh' ? '语言切换' : 'Language Switch'}
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.04] p-0.5"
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

        {/* Meltkit Split Stage: 7-Col Architectural Typography + 5-Col Studio Hardware Exhibition */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Stage: Identity + Commanding Display Headline + Actions */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              {/* Quiet Identity Lockup */}
              <div className="flex items-center gap-3.5">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/15 bg-zinc-900">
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
                <div className="min-w-0">
                  <p className="text-sm font-semibold tracking-tight text-white">
                    {lang === 'zh'
                      ? `${CANDIDATE.nameZh} · Aurora`
                      : `${CANDIDATE.nameEn} (${CANDIDATE.nameZh})`}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {t(UI_COPY.hero.photoCaption, lang)} · {t(CANDIDATE.education.school, lang)}
                  </p>
                </div>
              </div>

              {/* Commanding Architectural Headline */}
              <h1 className="mt-7 text-[clamp(2.2rem,3.9vw,3.35rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-white [text-wrap:balance]">
                {lang === 'zh' ? (
                  <>
                    <span className="block">让好产品，</span>
                    <span className="block">一看就懂、一试就信</span>
                  </>
                ) : (
                  t(UI_COPY.hero.headline, lang)
                )}
              </h1>

              {/* Editorial Lead Prose */}
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.75] text-zinc-300 sm:text-base">
                {t(UI_COPY.hero.lead, lang)}
              </p>
            </div>

            {/* Single Dominant CTA + Secondary Action + Quiet Archive Link */}
            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2 lg:mt-10">
              <a
                href="#cases"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#vibe-lab"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={ORIGINAL_URLS.projects}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 px-2.5 text-sm font-medium text-zinc-400 whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                <span>{t(UI_COPY.hero.archiveCta, lang)}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Stage: Borderless Exploded Hardware Render Seamlessly Blended into Obsidian Background */}
          <div className="relative flex min-h-[260px] items-center justify-center overflow-visible lg:col-span-5 lg:min-h-[360px]">
            {!visualError && (
              <ProgressiveImage
                src={assetUrl('/assets/portfolio/m800-exploded.webp')}
                alt={t(UI_COPY.hero.bentoCaptionTitle, lang)}
                darkSurface
                priority
                onError={() => setVisualError(true)}
                className="pointer-events-none h-full max-h-[350px] w-full scale-[1.08] object-contain object-center mix-blend-lighten [mask-image:radial-gradient(ellipse_90%_86%_at_50%_50%,black_62%,transparent_100%)] lg:scale-[1.16]"
              />
            )}
          </div>
        </div>

        {/* Full-Width 4-Column Meltkit Hairline Proof Rail */}
        <div
          aria-label={lang === 'zh' ? '核心可验证成果' : 'Verified Key Outcomes'}
          className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label.en}
              className="flex flex-col justify-between bg-[#101013] p-5 transition-colors duration-150 hover:bg-[#141418]"
            >
              <span className="font-mono text-[11px] font-medium text-blue-400/90 tabular-nums">
                0{idx + 1}.
              </span>
              <div className="mt-3">
                <p className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums sm:text-[26px]">
                  {t(metric.value, lang)}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-zinc-100 sm:text-[13px]">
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
    </section>
  );
}
