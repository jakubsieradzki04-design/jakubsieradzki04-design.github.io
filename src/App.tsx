import React, { useEffect, useState } from 'react';
import { Lang, UI_COPY } from './i18n/content';
import { Navbar } from './components/Navbar';
import { HeroAndScrollShowreel } from './components/HeroAndScrollShowreel';
import { ScreeningRoom } from './components/ScreeningRoom';
import { CombatStressTest } from './components/CombatStressTest';
import { BudgetCalculator } from './components/BudgetCalculator';
import { ContactSheet } from './components/ContactSheet';
import { DirectorFooter } from './components/DirectorFooter';
import { VideoModal } from './components/VideoModal';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'en' || q === 'pl') return q;
    return 'pl';
  });
  const [modalFilm, setModalFilm] = useState<'pilot' | 'zephyr' | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY.pageTitle[lang];
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#F2F4F7]">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <HeroAndScrollShowreel lang={lang} onOpenFilm={setModalFilm} />
        <ScreeningRoom lang={lang} onOpenFilm={setModalFilm} />
        <CombatStressTest lang={lang} />
        <BudgetCalculator lang={lang} />
        <ContactSheet lang={lang} />
      </main>
      <DirectorFooter lang={lang} />
      <VideoModal film={modalFilm} lang={lang} onClose={() => setModalFilm(null)} />
    </div>
  );
};

export default App;
