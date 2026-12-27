import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Lang, LINKS, UI_COPY } from '../i18n/content';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#pilot', label: UI_COPY.nav.pilot[lang] },
    { href: '#films', label: UI_COPY.nav.films[lang] },
    { href: '#systems', label: UI_COPY.nav.systems[lang] },
    { href: '#budget', label: UI_COPY.nav.budget[lang] },
    { href: '#stills', label: UI_COPY.nav.stills[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 h-16 w-full bg-[#0A0B0D]/95 backdrop-blur-md border-b border-[rgba(242,244,247,0.10)]">
      <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F542]"
        >
          <span className="h-2.5 w-2.5 bg-[#D4F542] inline-block shrink-0" aria-hidden="true" />
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-wide text-[#F2F4F7] uppercase">
            JAKUB SIERADZKI
          </span>
          <span className="hidden sm:inline-block bg-[#161A21] px-2 py-0.5 font-mono text-xs text-[#A8B1BD]">
            {LINKS.instagramHandle}
          </span>
        </a>

        {/* Desktop Anchor Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#C4CCD6] transition-colors hover:text-[#D4F542] focus:outline-none focus-visible:text-[#D4F542]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Switcher + Solid Primary CTA */}
        <div className="flex items-center gap-2.5">
          <div
            className="flex items-center bg-[#161A21] p-1"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              onClick={() => setLang('pl')}
              aria-pressed={lang === 'pl'}
              className={`px-2.5 py-1 font-mono text-xs font-semibold ${
                lang === 'pl'
                  ? 'bg-[#F2F4F7] text-[#0A0B0D]'
                  : 'bg-[#161A21] text-[#A8B1BD] hover:text-[#F2F4F7]'
              }`}
            >
              PL
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 font-mono text-xs font-semibold ${
                lang === 'en'
                  ? 'bg-[#F2F4F7] text-[#0A0B0D]'
                  : 'bg-[#161A21] text-[#A8B1BD] hover:text-[#F2F4F7]'
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center bg-[#D4F542] px-4 py-2 text-sm font-bold text-[#0A0B0D] transition-colors hover:bg-[#E2FF5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2F4F7]"
          >
            {UI_COPY.nav.cta[lang]}
          </a>

          {/* Solid Mobile Menu Button (no ghost outline) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden items-center justify-center bg-[#1E232C] p-2 text-[#F2F4F7] hover:bg-[#2A313E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Panel */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111318] border-b border-[rgba(242,244,247,0.12)] px-4 pt-3 pb-5">
          <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="bg-[#161A21] px-4 py-3 text-base font-semibold text-[#F2F4F7] hover:bg-[#1E232C]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center bg-[#D4F542] px-4 py-3 text-base font-bold text-[#0A0B0D]"
            >
              {UI_COPY.nav.cta[lang]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
