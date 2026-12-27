import React from 'react';
import { Play, ArrowUpRight, Maximize2 } from 'lucide-react';
import { Lang, LINKS, UI_COPY } from '../i18n/content';

interface ScreeningRoomProps {
  lang: Lang;
  onOpenFilm: (film: 'pilot' | 'zephyr') => void;
}

export const ScreeningRoom: React.FC<ScreeningRoomProps> = ({ lang, onOpenFilm }) => {
  return (
    <section
      id="films"
      className="border-b border-[rgba(242,244,247,0.10)] bg-[#0A0B0D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-xs text-[#D4F542]">
            <span className="bg-[#161A21] px-2 py-0.5 font-bold text-[#D4F542]">
              {UI_COPY.screening.sectionNum}
            </span>
            <span>{UI_COPY.screening.kicker[lang]}</span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
            {UI_COPY.screening.heading[lang]}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base sm:text-[17px] leading-[1.65] text-[#A8B1BD]">
            {UI_COPY.screening.sub[lang]}
          </p>
        </div>

        {/* FILM 1: CLOSE-QUARTERS ACTION PILOT (04:36) */}
        <article className="mt-12 bg-[#161A21] border border-[rgba(242,244,247,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 bg-[#0A0B0D] p-3 sm:p-4 flex flex-col justify-center">
              <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D]">
                <video
                  controls
                  preload="metadata"
                  poster="./media/posters/pilot_poster.webp"
                  className="h-full w-full object-contain bg-[#0A0B0D]"
                >
                  <source src="./media/videos/pilot_full_720p.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#A8B1BD]">
                <span className="truncate">{UI_COPY.screening.pilotMeta}</span>
                <button
                  type="button"
                  onClick={() => onOpenFilm('pilot')}
                  className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 bg-[#1E232C] px-2.5 py-1 text-[11px] font-semibold text-[#F2F4F7] hover:bg-[#2A313E]"
                >
                  <Maximize2 className="h-3 w-3 text-[#D4F542] shrink-0" />
                  <span>{lang === 'pl' ? 'Pełny ekran' : 'Theater Mode'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[rgba(242,244,247,0.10)]">
              <div>
                <div className="inline-block bg-[#111318] px-3 py-1 font-mono text-xs font-semibold text-[#D4F542]">
                  {UI_COPY.screening.pilotBadge[lang]}
                </div>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#F2F4F7]">
                  {UI_COPY.screening.pilotTitle}
                </h3>
                <p className="mt-3 text-base leading-[1.65] text-[#C4CCD6]">
                  {UI_COPY.screening.pilotDesc[lang]}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-b border-[rgba(242,244,247,0.10)] py-3.5 font-mono">
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'CZAS TRWANIA' : 'RUNTIME'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#F2F4F7]">04:36</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'KOSZT PRÓBKI' : 'BUDGET USED'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#D4F542]">263 CR</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'ASSETY STUDIO' : 'STUDIO ASSETS'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#F2F4F7]">56 GEN</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenFilm('pilot')}
                  className="inline-flex items-center justify-center gap-2 bg-[#D4F542] px-4 py-3 text-sm font-bold text-[#0A0B0D] hover:bg-[#E2FF5E] whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current shrink-0" />
                  <span>{UI_COPY.screening.pilotPrimaryCta[lang]}</span>
                </button>
                <a
                  href={LINKS.openProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1E232C] px-4 py-3 text-sm font-semibold text-[#F2F4F7] hover:bg-[#2A313E] whitespace-nowrap"
                >
                  <span>{UI_COPY.screening.pilotSecondaryCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4F542] shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* FILM 2: ZEPHYR: CLOSE QUARTERS (01:03) */}
        <article className="mt-8 bg-[#161A21] border border-[rgba(242,244,247,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 bg-[#0A0B0D] p-3 sm:p-4 flex flex-col justify-center">
              <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D]">
                <video
                  controls
                  preload="metadata"
                  poster="./media/posters/zephyr_poster.webp"
                  className="h-full w-full object-contain bg-[#0A0B0D]"
                >
                  <source src="./media/videos/zephyr_final_1080p.mp4" type="video/mp4" />
                </video>
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[11px] sm:text-xs text-[#A8B1BD]">
                <span className="truncate">{UI_COPY.screening.zephyrMeta}</span>
                <button
                  type="button"
                  onClick={() => onOpenFilm('zephyr')}
                  className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 bg-[#1E232C] px-2.5 py-1 text-[11px] font-semibold text-[#F2F4F7] hover:bg-[#2A313E]"
                >
                  <Maximize2 className="h-3 w-3 text-[#D4F542] shrink-0" />
                  <span>{lang === 'pl' ? 'Pełny ekran' : 'Theater Mode'}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[rgba(242,244,247,0.10)]">
              <div>
                <div className="inline-block bg-[#111318] px-3 py-1 font-mono text-xs font-semibold text-[#D4F542]">
                  {UI_COPY.screening.zephyrBadge[lang]}
                </div>
                <h3 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#F2F4F7]">
                  {UI_COPY.screening.zephyrTitle}
                </h3>
                <p className="mt-3 text-base leading-[1.65] text-[#C4CCD6]">
                  {UI_COPY.screening.zephyrDesc[lang]}
                </p>

                <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-b border-[rgba(242,244,247,0.10)] py-3.5 font-mono">
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'CZAS TRWANIA' : 'RUNTIME'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#F2F4F7]">01:03</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'KOSZT GENERACJI' : 'CREDITS SPENT'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#D4F542]">24 CR</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[#A8B1BD]">
                      {lang === 'pl' ? 'ROZDZIELCZOŚĆ' : 'MASTER RES'}
                    </dt>
                    <dd className="mt-0.5 text-sm font-bold text-[#F2F4F7]">1080P</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => onOpenFilm('zephyr')}
                  className="inline-flex items-center justify-center gap-2 bg-[#D4F542] px-4 py-3 text-sm font-bold text-[#0A0B0D] hover:bg-[#E2FF5E] whitespace-nowrap"
                >
                  <Play className="h-4 w-4 fill-current shrink-0" />
                  <span>{UI_COPY.screening.zephyrPrimaryCta[lang]}</span>
                </button>
                <a
                  href={LINKS.zephyrContest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#1E232C] px-4 py-3 text-sm font-semibold text-[#F2F4F7] hover:bg-[#2A313E] whitespace-nowrap"
                >
                  <span>{UI_COPY.screening.zephyrSecondaryCta[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4F542] shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* COMPACT "IN PRODUCTION" STRIP */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#111318] p-5 border border-[rgba(242,244,247,0.10)]">
          <div>
            <div className="font-mono text-xs font-semibold text-[#D4F542]">
              {UI_COPY.screening.inProdLabel[lang]}
            </div>
            <div className="mt-1 text-base font-semibold text-[#F2F4F7]">
              {UI_COPY.screening.inProdTitle[lang]}
            </div>
          </div>
          <a
            href={LINKS.arenaZeroContest}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#1E232C] px-4 py-2.5 text-sm font-semibold text-[#F2F4F7] hover:bg-[#2A313E]"
          >
            <span>{UI_COPY.screening.inProdBtn[lang]}</span>
            <ArrowUpRight className="h-4 w-4 text-[#D4F542]" />
          </a>
        </div>
      </div>
    </section>
  );
};
