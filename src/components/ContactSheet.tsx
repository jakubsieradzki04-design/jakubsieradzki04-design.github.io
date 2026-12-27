import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CONTACT_SHEET_FRAMES, Lang, UI_COPY } from '../i18n/content';

interface ContactSheetProps {
  lang: Lang;
}

export const ContactSheet: React.FC<ContactSheetProps> = ({ lang }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') {
        setSelectedIdx((i) => (i === null ? 0 : (i + 1) % CONTACT_SHEET_FRAMES.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIdx((i) =>
          i === null ? 0 : (i - 1 + CONTACT_SHEET_FRAMES.length) % CONTACT_SHEET_FRAMES.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIdx]);

  const activeFrame = selectedIdx !== null ? CONTACT_SHEET_FRAMES[selectedIdx] : null;

  return (
    <section
      id="stills"
      className="border-b border-[rgba(242,244,247,0.10)] bg-[#111318] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-xs text-[#D4F542]">
            <span className="bg-[#161A21] px-2 py-0.5 font-bold text-[#D4F542]">
              {UI_COPY.contactSheet.sectionNum}
            </span>
            <span>{UI_COPY.contactSheet.kicker[lang]}</span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
            {UI_COPY.contactSheet.heading[lang]}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base sm:text-[17px] leading-[1.65] text-[#A8B1BD]">
            {UI_COPY.contactSheet.sub[lang]}
          </p>
        </div>

        {/* Strict 16:9 Uniform Contact Sheet Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_SHEET_FRAMES.map((frame, idx) => (
            <button
              key={frame.id}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className="group flex flex-col justify-between bg-[#161A21] text-left border border-[rgba(242,244,247,0.10)] transition-colors hover:border-[#D4F542] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F542]"
            >
              <div className="w-full">
                {/* Film Edge Top Metadata Strip */}
                <div className="flex items-center justify-between bg-[#0A0B0D] px-3 py-1.5 font-mono text-[11px]">
                  <span className="text-[#A8B1BD]">
                    FRM {String(idx + 1).padStart(2, '0')} · {frame.projectTag[lang]}
                  </span>
                  <span className="font-bold text-[#D4F542]">{frame.tc}</span>
                </div>

                {/* Exact 16:9 Frame Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D]">
                  <img
                    src={frame.src}
                    alt={frame.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Director Note */}
                <div className="p-4">
                  <h3 className="font-display text-xl font-bold uppercase text-[#F2F4F7] group-hover:text-[#D4F542] transition-colors">
                    {frame.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-[1.55] text-[#A8B1BD]">
                    {frame.directorNote[lang]}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-3.5 pt-1">
                <span className="inline-block bg-[#1E232C] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F2F4F7] group-hover:bg-[#D4F542] group-hover:text-[#0A0B0D] transition-colors">
                  {UI_COPY.contactSheet.openFrameLabel[lang]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cinema Lightbox Modal */}
      {activeFrame && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0D]/95 p-4 sm:p-6"
          onClick={() => setSelectedIdx(null)}
        >
          <div
            className="w-full max-w-5xl bg-[#161A21] border border-[rgba(242,244,247,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between bg-[#0A0B0D] px-4 py-3 font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="bg-[#D4F542] px-2 py-0.5 font-bold text-[#0A0B0D]">
                  {activeFrame.tc}
                </span>
                <span className="text-[#A8B1BD]">
                  FRM {String(selectedIdx + 1).padStart(2, '0')}/08 · {activeFrame.projectTag[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-1.5 bg-[#1E232C] px-3 py-1.5 font-semibold text-[#F2F4F7] hover:bg-[#2A313E]"
              >
                <X className="h-4 w-4" />
                <span>ESC</span>
              </button>
            </div>

            {/* 16:9 Full Still */}
            <div className="relative aspect-video w-full bg-[#0A0B0D]">
              <img
                src={activeFrame.src}
                alt={activeFrame.title[lang]}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Caption + Prev/Next Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#F2F4F7]">
                  {activeFrame.title[lang]}
                </h3>
                <p className="mt-1 max-w-[68ch] text-sm sm:text-base text-[#C4CCD6]">
                  {activeFrame.directorNote[lang]}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + CONTACT_SHEET_FRAMES.length) %
                        CONTACT_SHEET_FRAMES.length
                    )
                  }
                  aria-label="Previous frame"
                  className="inline-flex items-center justify-center bg-[#1E232C] p-2.5 text-[#F2F4F7] hover:bg-[#2A313E]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % CONTACT_SHEET_FRAMES.length)
                  }
                  aria-label="Next frame"
                  className="inline-flex items-center justify-center bg-[#D4F542] p-2.5 text-[#0A0B0D] hover:bg-[#E2FF5E]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
