import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CANDIDATE, UI_COPY } from '../data/portfolioData';
import type { Lang } from '../types/portfolio';
import { t } from '../utils/pmmCalculators';

interface NavbarProps {
  lang: Lang;
}

const SECTION_IDS = ['cases', 'vibe-lab', 'playbook', 'experience', 'contact'] as const;

export function Navbar({ lang }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const navItems = [
    { id: 'cases', href: '#cases', label: t(UI_COPY.nav.cases, lang) },
    { id: 'vibe-lab', href: '#vibe-lab', label: t(UI_COPY.nav.vibeLab, lang) },
    { id: 'playbook', href: '#playbook', label: t(UI_COPY.nav.playbook, lang) },
    { id: 'experience', href: '#experience', label: t(UI_COPY.nav.experience, lang) },
  ];

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);

      // Determine active section by viewport top threshold (offset for 64px header)
      const anchorY = scrollTop + 140;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= anchorY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="rounded-sm text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-zinc-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
        >
          {CANDIDATE.wordmark}
        </a>

        {/* Zone 2: 4 concise single-line navigation links with live scroll-spy state */}
        <nav
          aria-label={lang === 'zh' ? '主导航' : 'Primary Navigation'}
          className="hidden items-center gap-8 text-sm font-medium md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative rounded-sm py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-white after:scale-x-100 after:bg-white'
                    : 'text-zinc-400 hover:text-white after:scale-x-0 after:bg-white/70 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA (desktop) + accessible menu trigger (mobile) */}
        <div className="flex shrink-0 items-center">
          <a
            href="#contact"
            className="hidden items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-950 whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-zinc-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B] md:inline-flex"
          >
            {t(UI_COPY.nav.cta, lang)}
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Whisper-thin 1px reading progress hairline (compositor-only transform) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-blue-500/85"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label={lang === 'zh' ? '移动端导航' : 'Mobile Navigation'}
          className="border-t border-white/10 bg-[#09090B] px-4 py-4 md:hidden"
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
                  className={`flex min-h-11 items-center rounded-lg px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
            >
              {t(UI_COPY.nav.cta, lang)}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
