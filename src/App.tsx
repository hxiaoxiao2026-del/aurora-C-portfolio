import { useEffect, useState } from 'react';
import { ArchiveAndExperience } from './components/ArchiveAndExperience';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PlaybookSection } from './components/PlaybookSection';
import { VibeCodingLab } from './components/VibeCodingLab';
import { CASE_STUDIES } from './data/portfolioData';
import type { CaseStudy, Lang } from './types/portfolio';

export default function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'Aurora 黄友情 — 产品营销作品集（阶跃星辰）'
        : 'Aurora Huang — Product Marketing Portfolio';
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar lang={lang} />

      <main>
        <HeroSection lang={lang} onLangChange={setLang} />

        <CaseStudiesSection lang={lang} onSelectCase={setSelectedCase} />

        <VibeCodingLab lang={lang} />

        <PlaybookSection lang={lang} />

        <ArchiveAndExperience lang={lang} />

        <ContactSection lang={lang} onLangChange={setLang} />
      </main>

      <CaseStudyModal
        study={selectedCase}
        allStudies={CASE_STUDIES}
        lang={lang}
        onSelectCase={setSelectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}
