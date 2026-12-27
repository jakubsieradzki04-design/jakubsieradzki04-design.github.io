import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { Lang, LINKS, UI_COPY } from '../i18n/content';

interface VideoModalProps {
  film: 'pilot' | 'zephyr' | null;
  lang: Lang;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ film, lang, onClose }) => {
  useEffect(() => {
    if (!film) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [film, onClose]);

  if (!film) return null;

  const isPilot = film === 'pilot';
  const title = isPilot ? UI_COPY.screening.pilotTitle : UI_COPY.screening.zephyrTitle;
  const meta = isPilot ? UI_COPY.screening.pilotMeta : UI_COPY.screening.zephyrMeta;
  const src = isPilot
    ? './media/videos/pilot_full_720p.mp4'
    : './media/videos/zephyr_final_1080p.mp4';
  const poster = isPilot
    ? './media/posters/pilot_poster.webp'
    : './media/posters/zephyr_poster.webp';
  const extUrl = isPilot ? LINKS.openProject : LINKS.zephyrContest;
  const extLabel = isPilot
    ? UI_COPY.screening.pilotSecondaryCta[lang]
    : UI_COPY.screening.zephyrSecondaryCta[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0D]/95 p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl bg-[#161A21] border border-[rgba(242,244,247,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0A0B0D] px-4 py-3">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#F2F4F7]">
              {title}
            </h3>
            <div className="font-mono text-[11px] text-[#A8B1BD]">{meta}</div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={extUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#1E232C] px-3 py-1.5 text-xs font-semibold text-[#F2F4F7] hover:bg-[#2A313E]"
            >
              <span>{extLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D4F542]" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video modal"
              className="inline-flex items-center gap-1 bg-[#D4F542] px-3 py-1.5 font-mono text-xs font-bold text-[#0A0B0D] hover:bg-[#E2FF5E]"
            >
              <X className="h-4 w-4" />
              <span>ESC</span>
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-[#0A0B0D]">
          <video
            key={src}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain bg-[#0A0B0D]"
          />
        </div>
      </div>
    </div>
  );
};
