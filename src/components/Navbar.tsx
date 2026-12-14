import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CANDIDATE, UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface NavbarProps {
  lang: Lang;
}

const SECTION_IDS = [
  'cases',
  'research-platform',
  'vibe-lab',
  'playbook',
  'experience',
  'contact',
] as const;

export function Navbar({ lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { id: 'cases', href: '#cases', num: '01', label: t(UI_COPY.nav.cases, lang) },
    { id: 'research-platform', href: '#research-platform', num: '02', label: t(UI_COPY.nav.research, lang) },
    { id: 'vibe-lab', href: '#vibe-lab', num: '03', label: t(UI_COPY.nav.vibeLab, lang) },
    { id: 'playbook', href: '#playbook', num: '04', label: t(UI_COPY.nav.playbook, lang) },
    { id: 'experience', href: '#experience', num: '05', label: t(UI_COPY.nav.experience, lang) },
  ];

  useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      setScrolled(scrollTop > 16);

      if (scrollTop < 140) {
        setActiveSection('');
        return;
      }

      const viewportAnchor = scrollTop + 148;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportAnchor) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const scheduleSync = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(syncScrollState);
      }
    };

    syncScrollState();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200 ${
        scrolled
          ? 'border-[#DCE6F5] bg-white/92 shadow-[0_8px_28px_-22px_rgba(20,56,128,0.16)]'
          : 'border-[#E6EDF6] bg-white/85'
      }`}
    >
      <div className="mx-auto flex h-[66px] max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Editorial Wordmark */}
        <a
          href="#top"
          className="rounded-sm text-base font-extrabold tracking-[-0.025em] text-[#12151C] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#1449B8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2"
        >
          {CANDIDATE.wordmark}
        </a>

        {/* Zone 2: 5 Single-Line Anchor Links with Crisp Amber Active Underline */}
        <nav
          aria-label={lang === 'zh' ? '主导航' : 'Primary Navigation'}
          className="hidden items-center gap-7 text-sm font-medium md:flex lg:gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-sm py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:rounded-full after:transition-transform after:duration-200 after:ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'font-semibold text-[#12151C] after:scale-x-100 after:bg-[#D4830A]'
                    : 'text-[#525D70] hover:text-[#12151C] after:scale-x-0 after:bg-[#D4830A]/70 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Signature Tactile Glass-Ceramic Capsule CTA + Mobile Toggle */}
        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            className="tactile-capsule hidden py-1.5 pr-1.5 pl-4 text-xs font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2 md:inline-flex"
          >
            <span>{t(UI_COPY.nav.cta, lang)}</span>
            <span className="tactile-orb h-7 w-7 shrink-0" aria-hidden="true">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileOpen
                ? lang === 'zh'
                  ? '关闭导航菜单'
                  : 'Close navigation menu'
                : lang === 'zh'
                  ? '打开导航菜单'
                  : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E6EDF6] bg-white text-[#12151C] transition-colors hover:border-[#C8D8EE] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* 2px Royal Blue -> Editorial Amber Reading Progress Hairline (60fps RAF compositor transform) */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#1449B8] to-[#D4830A] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label={lang === 'zh' ? '移动端导航' : 'Mobile Navigation'}
          className="animate-panel-settle border-t border-[#E6EDF6] bg-white/98 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F3F7FD] font-semibold text-[#1449B8]'
                      : 'text-[#525D70] hover:bg-[#F7FAFF] hover:text-[#12151C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'font-bold text-[#D4830A]' : 'text-[#7D889B]'
                    }`}
                  >
                    {item.num}
                  </span>
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="tactile-capsule mt-3 justify-between py-2 pr-2 pl-5 text-sm font-semibold"
            >
              <span>{t(UI_COPY.nav.cta, lang)}</span>
              <span className="tactile-orb h-8 w-8 shrink-0" aria-hidden="true">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
