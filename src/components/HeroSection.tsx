import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Play } from 'lucide-react';
import { CANDIDATE, HERO_METRICS, ORIGINAL_URLS, UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { assetUrl, t } from '../utils/pmmCalculators';
import { ProgressiveImage } from './ProgressiveImage';

interface HeroSectionProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const PARTNER_BRANDS = [
  {
    id: 'xiaomi',
    name: { zh: '小米 Xiaomi', en: 'Xiaomi' },
    roleNote: { zh: 'S 级生态链新品 GTM', en: 'S-Tier Ecosystem GTM' },
    logoPath: '/assets/portfolio/logo-xiaomi.webp',
  },
  {
    id: '70mai',
    name: { zh: '70mai 七十迈', en: '70mai' },
    roleNote: { zh: '年度事件 · IP · 4K 官网', en: 'Annual Events · IP · 4K Web' },
    logoPath: '/assets/portfolio/logo-70mai.webp',
  },
  {
    id: 'siemens',
    name: { zh: 'SIEMENS 西门子', en: 'SIEMENS' },
    roleNote: { zh: '精密医疗超声影片', en: 'Ultrasound Product Film' },
    logoPath: '/assets/portfolio/logo-siemens.webp',
  },
  {
    id: 'unilever',
    name: { zh: 'Unilever 联合利华', en: 'Unilever' },
    roleNote: { zh: '力士 / 奥妙 4A 创意', en: 'Lux / OMO 4A Creative' },
    logoPath: '/assets/portfolio/logo-unilever.webp',
  },
  {
    id: 'sf',
    name: { zh: 'SF 顺丰同城', en: 'SF Intra-City' },
    roleNote: { zh: '苏炳添 15s 体育跨界', en: 'Su Bingtian 15s Sports TVC' },
    logoPath: '/assets/portfolio/logo-sf.webp',
  },
  {
    id: 'cosco',
    name: { zh: 'COSCO 中远海运', en: 'COSCO Shipping' },
    roleNote: { zh: '全球航运 B2B 叙事', en: 'Enterprise Brand Narrative' },
    logoPath: '/assets/portfolio/logo-cosco.webp',
  },
  {
    id: 'deye',
    name: { zh: 'Deye 德业', en: 'Deye' },
    roleNote: { zh: '海清品牌 TVC 竞标', en: 'Hai Qing Brand TVC Pitch' },
    logoPath: '/assets/portfolio/logo-deye.webp',
  },
  {
    id: 'zoomlion',
    name: { zh: 'ZOOMLION 中联重科', en: 'ZOOMLION' },
    roleNote: { zh: '工业重器品牌宣传片', en: 'Industrial Flagship Film' },
    logoPath: '/assets/portfolio/logo-zoomlion.webp',
  },
] as const;

const METRIC_STRIP_OFFSETS = [
  'sm:mr-6 lg:mr-8',
  'sm:ml-6 lg:ml-8',
  'sm:ml-1.5 sm:mr-4.5 lg:ml-2 lg:mr-6',
  'sm:ml-7 lg:ml-9',
] as const;

const METRIC_STRIP_TARGETS = [
  '#cases',
  '#conversion-proof',
  '#research-platform',
  '#vibe-lab',
] as const;

export function HeroSection({ lang, onLangChange }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);
  const [hoveredBrandId, setHoveredBrandId] = useState<string | null>(null);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const activeBrand = hoveredBrandId
    ? PARTNER_BRANDS.find((brand) => brand.id === hoveredBrandId) ?? null
    : null;

  return (
    <section id="top" className="border-b border-[#E6EDF6] bg-[#FFFFFF]">
      {/* Glacial Mist Asymmetric Stage */}
      <div className="bg-glacial-hero relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_86%_8%,rgba(255,255,255,0.82),transparent_72%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 pt-5 pb-10 sm:px-8 sm:pt-7 sm:pb-14 lg:pt-8 lg:pb-16">
          {/* Quiet Top Utility Bar: Role Eyebrow + Bilingual Switch */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCE6F5]/80 pb-4">
            <p className="font-mono text-xs font-medium tracking-[0.04em] text-[#1449B8]">
              {t(UI_COPY.hero.kicker, lang)}
            </p>

            <div
              role="group"
              aria-label={lang === 'zh' ? '语言切换' : 'Language Switch'}
              className="inline-flex items-center rounded-full border border-[#DCE6F5] bg-white/85 p-0.5 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => onLangChange('zh')}
                aria-pressed={lang === 'zh'}
                className={`min-h-8 rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  lang === 'zh'
                    ? 'bg-[#12151C] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                中文
              </button>
              <button
                type="button"
                onClick={() => onLangChange('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-8 rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] ${
                  lang === 'en'
                    ? 'bg-[#12151C] text-white'
                    : 'text-[#525D70] hover:text-[#12151C]'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* 7:5 Asymmetric Editorial Stage */}
          <div className="mt-9 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Identity + Duotone Manifesto + 3-Phrase Cadence + Dual CTAs */}
            <div className="lg:col-span-7">
              {/* Quiet Author Identity Lockup */}
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DCE6F5] bg-white shadow-xs">
                  {!portraitError ? (
                    <ProgressiveImage
                      src={assetUrl('/assets/portfolio/portrait.jpg')}
                      alt={lang === 'zh' ? '黄友情（Aurora）头像' : 'Portrait of Aurora Huang'}
                      priority
                      onError={() => setPortraitError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#F3F7FD] text-xs font-bold text-[#1449B8]">
                      AH
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold tracking-tight text-[#12151C]">
                    {lang === 'zh'
                      ? `${CANDIDATE.nameZh} · Aurora`
                      : `${CANDIDATE.nameEn} (${CANDIDATE.nameZh})`}
                  </p>
                  <p className="mt-0.5 text-xs text-[#525D70]">
                    {t(UI_COPY.hero.photoCaption, lang)} · {t(CANDIDATE.education.school, lang)}
                  </p>
                </div>
              </div>

              {/* Duotone Editorial H1: Obsidian Ink + Editorial Amber */}
              <h1 className="mt-7 text-[clamp(2.25rem,3.9vw,3.35rem)] font-extrabold leading-[1.14] tracking-[-0.032em] [text-wrap:balance]">
                {lang === 'zh' ? (
                  <>
                    <span className="block text-[#12151C]">把模型的「能力边界」，</span>
                    <span className="block text-[#D4830A]">翻译成用户敢验证的承诺</span>
                  </>
                ) : (
                  <>
                    <span className="text-[#12151C]">Turn Model Boundaries Into </span>
                    <span className="text-[#D4830A]">Promises Users Dare Verify.</span>
                  </>
                )}
              </h1>

              {/* 3-Phrase Rhythmic Cadence (Zero Pills, Pure Typographic Dots) */}
              <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-semibold tracking-tight text-[#12151C] sm:text-[15px]">
                <span>{lang === 'zh' ? '用调研定卖点' : 'Research-Backed Positioning'}</span>
                <span aria-hidden="true" className="text-[#D4830A]">·</span>
                <span>{lang === 'zh' ? '用内容做增长' : 'Replicable Content Growth'}</span>
                <span aria-hidden="true" className="text-[#D4830A]">·</span>
                <span>{lang === 'zh' ? '用数据反哺产品' : 'Data-Driven R&D Feedback'}</span>
              </p>

              {/* Editorial Lead Prose */}
              <p className="mt-4 max-w-2xl text-[15px] leading-[1.76] text-[#525D70]">
                {t(UI_COPY.hero.lead, lang)}
              </p>

              {/* Dual Primary/Secondary Action Row + Quiet Visual Archive Link */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#cases"
                  className="tactile-capsule py-2 pr-2 pl-5 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
                >
                  <span>{t(UI_COPY.hero.primaryCta, lang)}</span>
                  <span className="tactile-orb h-8 w-8 shrink-0" aria-hidden="true">
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href="#vibe-lab"
                  className="inline-flex min-h-12 items-center gap-1.5 rounded-full border border-[#DCE6F5] bg-white px-5 py-2.5 text-sm font-semibold text-[#12151C] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C8D8EE] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
                >
                  <span>{t(UI_COPY.hero.secondaryCta, lang)}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#7D889B]" aria-hidden="true" />
                </a>

                <a
                  href={ORIGINAL_URLS.projects}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 px-2 text-sm font-medium text-[#525D70] whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-200 hover:text-[#1449B8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
                >
                  <span>{t(UI_COPY.hero.archiveCta, lang)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7D889B]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Staggered Editorial Horizontal Proof-Jump Strips */}
            <div
              aria-label={lang === 'zh' ? '核心可验证成果（点击直达举证）' : 'Verified Key Outcomes (Click to Jump)'}
              className="relative flex flex-col gap-3 lg:col-span-5"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#1449B8]/16 to-transparent sm:block"
              />
              {HERO_METRICS.map((metric, idx) => {
                const targetHref = METRIC_STRIP_TARGETS[idx] ?? '#cases';
                return (
                  <a
                    key={metric.label.en}
                    href={targetHref}
                    className={`gallery-shadow group relative block rounded-[18px] border border-white/95 bg-white/94 px-4 py-3.5 backdrop-blur-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#C8D8EE] hover:bg-white hover:shadow-[0_20px_44px_-24px_rgba(20,56,128,0.2)] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2 sm:px-5 sm:py-3.5 ${
                      METRIC_STRIP_OFFSETS[idx] ?? ''
                    }`}
                  >
                    {/* Top Row: Index + Title Left, Right-Aligned Hero Figure */}
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex min-w-0 items-baseline gap-2.5">
                        <span className="w-5 shrink-0 font-mono text-[11px] font-bold tracking-[0.04em] text-[#D4830A] tabular-nums">
                          0{idx + 1}
                        </span>
                        <p className="truncate text-[13.5px] font-bold tracking-[-0.015em] text-[#12151C] transition-colors duration-200 group-hover:text-[#1449B8] sm:text-sm">
                          {t(metric.label, lang)}
                        </p>
                      </div>

                      <p
                        className={`shrink-0 font-mono font-bold leading-none tracking-[-0.03em] text-[#1449B8] tabular-nums transition-colors duration-200 group-hover:text-[#0E3791] ${
                          lang === 'en'
                            ? 'text-[18px] sm:text-[19px]'
                            : 'text-[20px] sm:text-[22px]'
                        }`}
                      >
                        {t(metric.value, lang)}
                      </p>
                    </div>

                    {/* Bottom Row: Optically Aligned Single-Line Context + Quiet Jump Cue */}
                    <div className="mt-1.5 flex items-center justify-between gap-3 pl-[30px]">
                      <p className="truncate text-xs leading-relaxed text-[#525D70]">
                        {t(metric.context, lang)}
                      </p>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[#C4D1E4] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1449B8]"
                      />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Pure White Centered Brand Logos Wall (Referenced from aurora-e-portfolio) */}
      <div className="border-t border-[#E6EDF6] bg-[#FFFFFF] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <h2 className="text-xl font-semibold tracking-tight text-[#12151C] sm:text-2xl">
            {lang === 'en' ? (
              <>
                Flagship Brands{' '}
                <span className="font-bold italic text-[#D4830A]">Served & Collaborated</span>
              </>
            ) : (
              <>
                历年服务与协同{' '}
                <span className="font-bold italic text-[#D4830A]">头部品牌</span>
              </>
            )}
          </h2>

          <div className="mt-4 flex justify-center">
            <a
              href={ORIGINAL_URLS.videoTvc}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D8E5F8] bg-[#EEF4FD] px-4 py-1.5 text-xs font-semibold text-[#1449B8] transition-colors hover:bg-[#E2ECFB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
            >
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1449B8] text-white"
                aria-hidden="true"
              >
                <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
              </span>
              <span>
                {lang === 'en'
                  ? 'Watch Curated 4A & Brand Films'
                  : '观看精选 4A 影视与品牌成片'}
              </span>
            </a>
          </div>

          <div
            aria-label={lang === 'zh' ? '历年服务与协同头部品牌' : 'Flagship brands served'}
            className="group/brands mt-9 grid grid-cols-2 items-center gap-x-5 gap-y-6 sm:grid-cols-4 lg:grid-cols-8"
          >
            {PARTNER_BRANDS.map((brand) => {
              const nameText = t(brand.name, lang);
              const noteText = t(brand.roleNote, lang);
              const isFailed = Boolean(failedLogos[brand.id]);

              return (
                <div
                  key={brand.id}
                  tabIndex={0}
                  onMouseEnter={() => setHoveredBrandId(brand.id)}
                  onMouseLeave={() => setHoveredBrandId(null)}
                  onFocus={() => setHoveredBrandId(brand.id)}
                  onBlur={() => setHoveredBrandId(null)}
                  title={`${nameText} · ${noteText}`}
                  className="group flex h-12 cursor-default items-center justify-center px-2 transition-all duration-300 ease-out group-hover/brands:opacity-[0.38] hover:!opacity-100 hover:-translate-y-0.5 focus-visible:rounded-lg focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8]/40 sm:h-14"
                >
                  {isFailed ? (
                    <span className="text-xs font-bold tracking-tight text-[#12151C]">
                      {nameText}
                    </span>
                  ) : (
                    <img
                      src={assetUrl(brand.logoPath)}
                      alt={nameText}
                      loading="eager"
                      onError={() =>
                        setFailedLogos((prev) => ({ ...prev, [brand.id]: true }))
                      }
                      className="max-h-7 w-auto max-w-[104px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06] sm:max-h-8 sm:max-w-[116px]"
                    />
                  )}
                </div>
              );
            })}
          </div>

          <p className="mt-6 min-h-5 text-xs text-[#7D889B] transition-opacity duration-200">
            {activeBrand ? (
              <>
                <span className="font-semibold text-[#12151C]">
                  {t(activeBrand.name, lang)}
                </span>
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#525D70]">{t(activeBrand.roleNote, lang)}</span>
              </>
            ) : lang === 'en' ? (
              'Spanning consumer tech, precision medical, global industry & mass FMCG'
            ) : (
              '跨越消费科技、精密医疗、全球制造与国民消费领域'
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
