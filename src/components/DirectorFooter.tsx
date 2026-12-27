import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { Lang, LINKS, UI_COPY } from '../i18n/content';

interface DirectorFooterProps {
  lang: Lang;
}

export const DirectorFooter: React.FC<DirectorFooterProps> = ({ lang }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement('textarea');
      el.value = LINKS.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <footer id="contact" className="bg-[#0A0B0D] py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Bio Block (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs text-[#D4F542]">
              <span className="bg-[#161A21] px-2 py-0.5 font-bold text-[#D4F542]">
                {UI_COPY.footer.sectionNum}
              </span>
              <span>{UI_COPY.footer.kicker[lang]}</span>
            </div>

            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
              {UI_COPY.footer.heading[lang]}
            </h2>

            <p className="mt-5 max-w-[65ch] text-base sm:text-[17px] leading-[1.68] text-[#C4CCD6]">
              {UI_COPY.footer.bio[lang]}
            </p>
          </div>

          {/* Right Direct Action Stack (5 cols) - All Solid High-Contrast Buttons */}
          <div className="bg-[#161A21] p-6 sm:p-8 border border-[rgba(242,244,247,0.12)] lg:col-span-5">
            <div className="font-mono text-xs text-[#A8B1BD]">
              {lang === 'pl' ? 'BEZPOŚREDNI KONTAKT' : 'DIRECT CHANNELS'}
            </div>
            <div className="mt-1 font-mono text-base sm:text-lg font-bold text-[#F2F4F7] break-all">
              {LINKS.email}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={`mailto:${LINKS.email}?subject=${encodeURIComponent(
                  'Higgsfield Action Series / Jakub Sieradzki'
                )}`}
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#D4F542] px-5 py-3.5 text-sm sm:text-base font-bold text-[#0A0B0D] transition-colors hover:bg-[#E2FF5E]"
              >
                <Mail className="h-4 w-4" />
                <span>{UI_COPY.footer.emailBtn[lang]}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex w-full items-center justify-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-semibold transition-colors ${
                  copied
                    ? 'bg-[#F2F4F7] text-[#0A0B0D]'
                    : 'bg-[#1E232C] text-[#F2F4F7] hover:bg-[#2A313E]'
                }`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 text-[#D4F542]" />}
                <span>
                  {copied ? UI_COPY.footer.copiedBtn[lang] : UI_COPY.footer.copyBtn[lang]}
                </span>
              </button>

              <a
                href={LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center justify-between bg-[#1E232C] px-5 py-3.5 text-sm sm:text-base font-semibold text-[#F2F4F7] transition-colors hover:bg-[#2A313E]"
              >
                <span>{UI_COPY.footer.igBtn[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D4F542]" />
              </a>

              <a
                href={LINKS.higgsfieldProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center justify-between bg-[#1E232C] px-5 py-3.5 text-sm sm:text-base font-semibold text-[#F2F4F7] transition-colors hover:bg-[#2A313E]"
              >
                <span>{UI_COPY.footer.hfBtn[lang]}</span>
                <ArrowUpRight className="h-4 w-4 text-[#D4F542]" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Colophon */}
        <div className="mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[rgba(242,244,247,0.10)] pt-6 font-mono text-xs text-[#A8B1BD]">
          <span>{UI_COPY.footer.bottomNote[lang]}</span>
          <span>
            JAKUB SIERADZKI · {LINKS.instagramHandle} · {LINKS.higgsfieldHandle}
          </span>
        </div>
      </div>
    </footer>
  );
};
