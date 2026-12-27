import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, ArrowUpRight, Film } from 'lucide-react';
import { Lang, LINKS, SCROLL_CHAPTERS, UI_COPY } from '../i18n/content';

interface HeroAndScrollShowreelProps {
  lang: Lang;
  onOpenFilm: (film: 'pilot' | 'zephyr') => void;
}

const TOTAL_FRAMES = 144;

function formatTimecode(seconds: number): string {
  const s = Math.max(0, Math.min(276, Math.round(seconds)));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export const HeroAndScrollShowreel: React.FC<HeroAndScrollShowreelProps> = ({
  lang,
  onOpenFilm,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES + 1).fill(null));
  const currentFrameRef = useRef<number>(1);
  const rafRef = useRef<number | null>(null);

  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [displayFrame, setDisplayFrame] = useState<number>(1);
  const [progressPct, setProgressPct] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [loadedCount, setLoadedCount] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const drawFrame = useCallback((targetIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const clamped = Math.max(1, Math.min(TOTAL_FRAMES, targetIdx));
    let img = imagesRef.current[clamped];

    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = clamped - offset;
        const next = clamped + offset;
        if (
          prev >= 1 &&
          imagesRef.current[prev]?.complete &&
          imagesRef.current[prev]!.naturalWidth > 0
        ) {
          img = imagesRef.current[prev];
          break;
        }
        if (
          next <= TOTAL_FRAMES &&
          imagesRef.current[next]?.complete &&
          imagesRef.current[next]!.naturalWidth > 0
        ) {
          img = imagesRef.current[next];
          break;
        }
      }
    }

    if (img && img.complete && img.naturalWidth > 0) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let cancelled = false;

    const order: number[] = [];
    const seen = new Set<number>();
    const push = (n: number) => {
      if (n >= 1 && n <= TOTAL_FRAMES && !seen.has(n)) {
        seen.add(n);
        order.push(n);
      }
    };

    [1, 37, 73, 109, 18, 54, 90, 126, 144].forEach(push);
    for (let i = 1; i <= TOTAL_FRAMES; i += 4) push(i);
    for (let i = 1; i <= TOTAL_FRAMES; i += 2) push(i);
    for (let i = 1; i <= TOTAL_FRAMES; i++) push(i);

    let pointer = 0;
    const CONCURRENCY = 6;

    const loadNext = () => {
      if (cancelled || pointer >= order.length) return;
      const idx = order[pointer++];
      const img = new Image();
      img.decoding = 'async';
      img.src = `./media/scroll/frame_${String(idx).padStart(3, '0')}.webp`;
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        setLoadedCount((c) => c + 1);
        if (idx === 1 || Math.abs(idx - currentFrameRef.current) <= 4) {
          drawFrame(currentFrameRef.current);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let c = 0; c < CONCURRENCY; c++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [reducedMotion, drawFrame]);

  useEffect(() => {
    if (reducedMotion) return;

    const updateFromScroll = () => {
      rafRef.current = null;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const stickyOffset = 64;
      const scrollable = track.offsetHeight - (window.innerHeight - stickyOffset);
      if (scrollable <= 0) return;

      const raw = (stickyOffset - rect.top) / scrollable;
      const progress = Math.max(0, Math.min(1, raw));
      const frame = Math.max(
        1,
        Math.min(TOTAL_FRAMES, Math.round(1 + progress * (TOTAL_FRAMES - 1)))
      );

      currentFrameRef.current = frame;
      drawFrame(frame);
      setDisplayFrame(frame);
      setProgressPct(progress * 100);

      const chIdx = Math.min(3, Math.floor((frame - 1) / 36));
      setActiveChapterIdx(chIdx);
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion, drawFrame]);

  // Instant 1:1 chapter jump with zero smooth-scroll desync
  const jumpToChapter = (idx: number) => {
    const ch = SCROLL_CHAPTERS[idx];
    const targetFrame = ch.frameStart;
    setActiveChapterIdx(idx);
    setDisplayFrame(targetFrame);
    currentFrameRef.current = targetFrame;
    drawFrame(targetFrame);

    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;
    const stickyOffset = 64;
    const scrollable = track.offsetHeight - (window.innerHeight - stickyOffset);
    const targetProgress = (targetFrame - 1) / (TOTAL_FRAMES - 1);
    setProgressPct(targetProgress * 100);
    const trackTopDoc = track.getBoundingClientRect().top + window.scrollY - stickyOffset;
    window.scrollTo({
      top: Math.round(trackTopDoc + targetProgress * Math.max(0, scrollable)),
      behavior: 'instant' as ScrollBehavior,
    });
  };

  const activeChapter = SCROLL_CHAPTERS[activeChapterIdx];
  const chapterLocalProgress = Math.max(
    0,
    Math.min(
      1,
      (displayFrame - activeChapter.frameStart) /
        Math.max(1, activeChapter.frameEnd - activeChapter.frameStart)
    )
  );
  const currentPilotSec =
    activeChapter.realTcStartSec +
    chapterLocalProgress * (activeChapter.realTcEndSec - activeChapter.realTcStartSec);

  return (
    <div id="top" className="bg-[#0A0B0D]">
      {/* PART 1: ABOVE-THE-FOLD DIRECTOR HERO */}
      <section className="relative border-b border-[rgba(242,244,247,0.10)] film-grain">
        <div className="mx-auto max-w-[1360px] px-4 pt-7 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Left Editorial Pitch Column (7 cols) */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 bg-[#161A21] px-3 py-1.5">
                <span className="h-2 w-2 bg-[#D4F542] shrink-0" aria-hidden="true" />
                <span className="font-mono text-[11px] sm:text-xs font-medium tracking-wider text-[#C4CCD6]">
                  {UI_COPY.hero.kicker[lang]}
                </span>
              </div>

              <h1 className="font-display text-[2.55rem] leading-[0.95] font-extrabold tracking-tight text-[#F2F4F7] uppercase sm:text-6xl lg:text-[4.15rem]">
                <span className="block">{UI_COPY.hero.h1Line1[lang]}</span>
                <span className="mt-1 block text-[#D4F542]">{UI_COPY.hero.h1Line2[lang]}</span>
              </h1>

              <p className="mt-5 max-w-[64ch] text-base sm:text-[17px] leading-[1.65] text-[#C4CCD6]">
                {UI_COPY.hero.lead[lang]}
              </p>

              {/* High-Contrast Solid CTAs - Full width stacked on mobile, single clean row on desktop */}
              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onOpenFilm('pilot')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#D4F542] px-4 py-3.5 text-sm font-bold text-[#0A0B0D] hover:bg-[#E2FF5E] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2F4F7]"
                >
                  <Play className="h-4 w-4 fill-current shrink-0" />
                  <span>{UI_COPY.hero.ctaWatchPilot[lang]}</span>
                </button>

                <a
                  href={LINKS.openProject}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#1E232C] px-4 py-3.5 text-sm font-semibold text-[#F2F4F7] hover:bg-[#2A313E] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F542]"
                >
                  <span>{UI_COPY.hero.ctaOpenHiggsfield[lang]}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4F542] shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenFilm('zephyr')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#161A21] px-4 py-3.5 text-sm font-semibold text-[#F2F4F7] hover:bg-[#222833] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F542]"
                >
                  <Film className="h-4 w-4 text-[#D4F542] shrink-0" />
                  <span>{UI_COPY.hero.ctaWatchZephyr[lang]}</span>
                </button>
              </div>
            </div>

            {/* Right Director's Field Monitor + Verified Telemetry (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-[#161A21] p-2.5 sm:p-3 border border-[rgba(242,244,247,0.12)]">
                <div className="mb-2 flex items-center justify-between px-1 font-mono text-[11px] text-[#A8B1BD]">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#D4F542] inline-block" />
                    SHOWREEL LOOP · 24 FPS
                  </span>
                  <span>{LINKS.higgsfieldHandle}</span>
                </div>

                <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D]">
                  <video
                    src="./media/videos/sizzle_loop_720p.mp4"
                    poster="./media/posters/pilot_poster.webp"
                    autoPlay={!reducedMotion}
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute bottom-3 right-3">
                    <button
                      type="button"
                      onClick={() => onOpenFilm('pilot')}
                      className="inline-flex items-center gap-2 bg-[#D4F542] px-3.5 py-2 font-mono text-xs font-bold text-[#0A0B0D] hover:bg-[#E2FF5E]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>04:36 FULL</span>
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  <div className="bg-[#111318] p-2.5">
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat1Label[lang]}
                    </div>
                    <div className="mt-0.5 font-display text-2xl font-extrabold text-[#F2F4F7]">
                      {UI_COPY.hero.stat1Val}
                    </div>
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat1Sub[lang]}
                    </div>
                  </div>
                  <div className="bg-[#111318] p-2.5">
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat2Label[lang]}
                    </div>
                    <div className="mt-0.5 font-display text-2xl font-extrabold text-[#F2F4F7]">
                      {UI_COPY.hero.stat2Val}
                    </div>
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat2Sub[lang]}
                    </div>
                  </div>
                  <div className="bg-[#111318] p-2.5">
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat3Label[lang]}
                    </div>
                    <div className="mt-0.5 font-display text-2xl font-extrabold text-[#D4F542]">
                      {UI_COPY.hero.stat3Val}
                    </div>
                    <div className="font-mono text-[10px] text-[#A8B1BD]">
                      {UI_COPY.hero.stat3Sub[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[rgba(242,244,247,0.10)] pt-4 font-mono text-xs text-[#A8B1BD]">
            <span>{UI_COPY.hero.scrollCue[lang]}</span>
            <span className="hidden sm:inline">01 → 04 · 144 WEBP FRAMES</span>
          </div>
        </div>
      </section>

      {/* PART 2: SCROLL-DRIVEN 4-CHAPTER CINEMA SHOWREEL */}
      <section
        id="pilot"
        aria-label="Scroll-driven Pilot Breakdown"
        className="border-b border-[rgba(242,244,247,0.10)] bg-[#111318]"
      >
        {reducedMotion ? (
          <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-8">
            <div className="mb-4 bg-[#161A21] px-4 py-2.5 font-mono text-xs text-[#D4F542]">
              {UI_COPY.showreel.reducedMotionNote[lang]}
            </div>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-8">
                <div className="aspect-video w-full overflow-hidden bg-[#0A0B0D] border border-[rgba(242,244,247,0.12)]">
                  <img
                    src={activeChapter.stillFallback}
                    alt={activeChapter.title[lang]}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
              <div className="lg:col-span-4 bg-[#161A21] p-6 border border-[rgba(242,244,247,0.10)]">
                <div className="grid grid-cols-4 gap-1.5 mb-5">
                  {SCROLL_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`py-2 font-mono text-xs font-bold ${
                        idx === activeChapterIdx
                          ? 'bg-[#D4F542] text-[#0A0B0D]'
                          : 'bg-[#1E232C] text-[#F2F4F7] hover:bg-[#2A313E]'
                      }`}
                    >
                      {ch.num} · {ch.tcLabel}
                    </button>
                  ))}
                </div>
                <div className="font-mono text-xs text-[#D4F542]">{activeChapter.techNote[lang]}</div>
                <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-[#F2F4F7]">
                  {activeChapter.num} · {activeChapter.title[lang]}
                </h2>
                <p className="mt-3 text-base leading-[1.65] text-[#C4CCD6]">
                  {activeChapter.body[lang]}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenFilm('pilot')}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#D4F542] px-4 py-3 text-sm font-bold text-[#0A0B0D] hover:bg-[#E2FF5E]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>{UI_COPY.showreel.playFullBtn[lang]}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div ref={trackRef} className="relative h-[225vh] lg:h-[260vh]">
            <div className="sticky top-16 flex h-[calc(100dvh-4rem)] w-full flex-col justify-start pt-3 lg:justify-center lg:pt-0 overflow-hidden bg-[#111318]">
              <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-2.5 sm:gap-3 px-4 py-2 sm:px-6 lg:px-8">
                {/* Top Film-Strip Scrubber Telemetry Bar */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                    <div className="flex items-center gap-3">
                      <span className="bg-[#D4F542] px-2 py-0.5 font-bold text-[#0A0B0D]">
                        TC {formatTimecode(currentPilotSec)} / 04:36
                      </span>
                      <span className="text-[#A8B1BD] hidden sm:inline">
                        {UI_COPY.showreel.hudTitle[lang]}
                      </span>
                    </div>
                    <div className="text-[#A8B1BD]">
                      FRM {String(displayFrame).padStart(3, '0')}/144
                      {loadedCount < 36
                        ? ` · SYNC ${Math.min(100, Math.round((loadedCount / 36) * 100))}%`
                        : ''}
                    </div>
                  </div>

                  <div className="relative h-1.5 w-full bg-[#1E232C]">
                    <div
                      className="h-full bg-[#D4F542]"
                      style={{ width: `${progressPct}%` }}
                    />
                    <span className="absolute top-0 left-1/4 h-full w-0.5 bg-[#0A0B0D]" />
                    <span className="absolute top-0 left-2/4 h-full w-0.5 bg-[#0A0B0D]" />
                    <span className="absolute top-0 left-3/4 h-full w-0.5 bg-[#0A0B0D]" />
                  </div>
                </div>

                {/* Main Stage: Full Uncropped 16:9 Canvas + Synchronized Chapter Director Card */}
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:items-stretch lg:gap-6">
                  <div className="lg:col-span-8">
                    <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D] border border-[rgba(242,244,247,0.14)]">
                      <canvas
                        ref={canvasRef}
                        width={960}
                        height={540}
                        className="h-full w-full object-contain bg-[#0A0B0D]"
                      />
                      <div className="pointer-events-none absolute top-2.5 left-2.5 bg-[#0A0B0D]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F2F4F7]">
                        {activeChapter.num} · {activeChapter.title[lang].toUpperCase()} ({activeChapter.tcLabel})
                      </div>
                    </div>
                  </div>

                  {/* 4-Column Synchronized Chapter Panel - Zero transition-colors flash */}
                  <div className="flex flex-col justify-between bg-[#161A21] p-4 sm:p-6 border border-[rgba(242,244,247,0.10)] lg:col-span-4">
                    <div>
                      <div className="grid grid-cols-4 gap-1.5" role="tablist" aria-label="Showreel Chapters">
                        {SCROLL_CHAPTERS.map((ch, idx) => {
                          const isActive = idx === activeChapterIdx;
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              onClick={() => jumpToChapter(idx)}
                              className={`py-2 px-1 font-mono text-xs font-bold ${
                                isActive
                                  ? 'bg-[#D4F542] text-[#0A0B0D]'
                                  : 'bg-[#1E232C] text-[#C4CCD6] hover:bg-[#2A313E] hover:text-[#F2F4F7]'
                              }`}
                            >
                              <span className={isActive ? 'text-[#0A0B0D]' : 'text-inherit'}>
                                {ch.num}
                                <span className="hidden sm:inline"> · {ch.tcLabel}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 sm:mt-6">
                        <div className="font-mono text-[11px] font-medium tracking-wider text-[#D4F542]">
                          {activeChapter.techNote[lang]}
                        </div>
                        <div className="mt-1.5 flex items-baseline gap-2.5">
                          <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#D4F542]">
                            {activeChapter.num}
                          </span>
                          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
                            {activeChapter.title[lang]}
                          </h2>
                        </div>
                        <p className="mt-2.5 text-sm sm:text-base leading-[1.6] text-[#C4CCD6]">
                          {activeChapter.body[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[rgba(242,244,247,0.10)]">
                      <button
                        type="button"
                        onClick={() => onOpenFilm('pilot')}
                        className="inline-flex w-full items-center justify-center gap-2 bg-[#D4F542] px-4 py-2.5 sm:py-3 text-sm font-bold text-[#0A0B0D] hover:bg-[#E2FF5E]"
                      >
                        <Play className="h-4 w-4 fill-current" />
                        <span>{UI_COPY.showreel.playFullBtn[lang]}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
