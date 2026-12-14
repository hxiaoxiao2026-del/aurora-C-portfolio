import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { ArchiveAndExperience } from './components/ArchiveAndExperience';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlaybookSection } from './components/PlaybookSection';
import { ResearchAndPlatformSection } from './components/ResearchAndPlatformSection';
import { VibeCodingLab } from './components/VibeCodingLab';
import { CASE_STUDIES } from './data/portfolioData';
import type { CaseStudy, Lang } from './types/portfolio';

export default function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'Aurora 黄友情 — 大模型产品营销作品集'
        : 'Aurora Huang — LLM Product Marketing Portfolio';
  }, [lang]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 640);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#12151C]">
      <Navbar lang={lang} />

      <main>
        {/* Hero: Glacial Mist + Pure White Brand Wall */}
        <HeroSection lang={lang} onLangChange={setLang} />

        {/* Q1 & Q2: Pure White — Content Engine + Value Translation + 3 Core Cases & CVR Proof */}
        <CaseStudiesSection lang={lang} onSelectCase={setSelectedCase} />

        {/* Q3 & Q4: Glacial Mist — Research Product Feedback + Platform-Native 3-Way Rewrites */}
        <ResearchAndPlatformSection lang={lang} />

        {/* Q5: Pure White — 5 Clickable AI Prototypes + 3 Real Failure Cases */}
        <VibeCodingLab lang={lang} />

        {/* Q6: Glacial Mist — 30-Day Weekly Sprint Plan + Hardware-to-AI Translation Matrix */}
        <PlaybookSection lang={lang} />

        {/* Video Craft Proof + Sticky Career Accordion + Working English Summary: Pure White */}
        <ArchiveAndExperience lang={lang} />

        {/* Contact & Live Demo Booking: Glacial Mist + Pure White Footer */}
        <ContactSection lang={lang} onLangChange={setLang} />
      </main>

      <CaseStudyModal
        study={selectedCase}
        allStudies={CASE_STUDIES}
        lang={lang}
        onSelectCase={setSelectedCase}
        onClose={() => setSelectedCase(null)}
      />

      {/* Floating Glass-Ceramic Back-to-Top Capsule (visible past 640px scroll) */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={lang === 'zh' ? '返回页面顶部' : 'Back to top'}
        tabIndex={showBackToTop ? 0 : -1}
        className={`fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2 rounded-full border border-[#DCE6F5] bg-white/92 px-4 text-xs font-semibold text-[#12151C] shadow-[0_14px_32px_-12px_rgba(20,56,128,0.22)] backdrop-blur-xl transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C8D8EE] hover:text-[#1449B8] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1449B8] focus-visible:ring-offset-2 sm:right-7 sm:bottom-7 ${
          showBackToTop
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUp className="h-3.5 w-3.5 text-[#1449B8]" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">
          {lang === 'zh' ? '返回顶部' : 'Top'}
        </span>
      </button>
    </div>
  );
}
