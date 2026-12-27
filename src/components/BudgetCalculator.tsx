import React, { useState } from 'react';
import {
  Lang,
  MODEL_PIPELINES,
  RETAKE_MODES,
  SCALE_TARGETS,
  UI_COPY,
} from '../i18n/content';

interface BudgetCalculatorProps {
  lang: Lang;
}

function formatCredits(n: number, lang: Lang): string {
  const rounded = Math.round(n);
  return lang === 'pl'
    ? rounded.toLocaleString('pl-PL')
    : rounded.toLocaleString('en-US');
}

function formatDurationFromSec(sec: number, lang: Lang): string {
  if (sec < 60) {
    return `${sec.toFixed(1)} s`;
  }
  const mins = sec / 60;
  if (mins < 60) {
    const m = Math.floor(mins);
    const s = Math.round(sec - m * 60);
    return lang === 'pl' ? `${m} min ${s} s` : `${m}m ${s}s`;
  }
  const hrs = Math.floor(mins / 60);
  const remM = Math.round(mins - hrs * 60);
  return lang === 'pl' ? `${hrs} godz. ${remM} min` : `${hrs}h ${remM}m`;
}

export const BudgetCalculator: React.FC<BudgetCalculatorProps> = ({ lang }) => {
  const [scaleId, setScaleId] = useState<string>('pilot');
  const [modelId, setModelId] = useState<string>('cs4-1080');
  const [retakeId, setRetakeId] = useState<string>('realistic');

  const scale = SCALE_TARGETS.find((s) => s.id === scaleId) ?? SCALE_TARGETS[0];
  const model = MODEL_PIPELINES.find((m) => m.id === modelId) ?? MODEL_PIPELINES[1];
  const retake = RETAKE_MODES.find((r) => r.id === retakeId) ?? RETAKE_MODES[1];

  const effectiveCrPerSec =
    model.baseCrPerSec === null ? retake.hybridRate : model.baseCrPerSec * retake.multiplier;

  const totalCredits = Math.round(scale.seconds * effectiveCrPerSec);

  const plusFinishedSec = 1200 / effectiveCrPerSec;
  const ultraFinishedSec = 9000 / effectiveCrPerSec;
  const grantFinishedSec = 200000 / effectiveCrPerSec;

  return (
    <section
      id="budget"
      className="border-b border-[rgba(242,244,247,0.10)] bg-[#0A0B0D] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 font-mono text-xs text-[#D4F542]">
            <span className="bg-[#161A21] px-2 py-0.5 font-bold text-[#D4F542]">
              {UI_COPY.calculator.sectionNum}
            </span>
            <span>{UI_COPY.calculator.kicker[lang]}</span>
          </div>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
            {UI_COPY.calculator.heading[lang]}
          </h2>
          <p className="mt-3 max-w-[65ch] text-base sm:text-[17px] leading-[1.65] text-[#A8B1BD]">
            {UI_COPY.calculator.sub[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Controls (7 cols) - Instant crisp state switching, explicit child colors */}
          <div className="space-y-7 lg:col-span-7">
            {/* Step 1: Production Scale */}
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold text-[#A8B1BD]">
                {UI_COPY.calculator.step1Label[lang]}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SCALE_TARGETS.map((item) => {
                  const active = item.id === scale.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScaleId(item.id)}
                      aria-pressed={active}
                      className={`p-3.5 text-left ${
                        active
                          ? 'bg-[#D4F542]'
                          : 'bg-[#161A21] hover:bg-[#1E232C]'
                      }`}
                    >
                      <div
                        className={`text-sm font-bold ${
                          active ? 'text-[#0A0B0D]' : 'text-[#F2F4F7]'
                        }`}
                      >
                        {item.label[lang]}
                      </div>
                      <div
                        className={`mt-1 font-mono text-[11px] ${
                          active ? 'text-[#0A0B0D] font-semibold' : 'text-[#A8B1BD]'
                        }`}
                      >
                        {item.sub[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Flagship Model / Pipeline */}
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold text-[#A8B1BD]">
                {UI_COPY.calculator.step2Label[lang]}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MODEL_PIPELINES.map((m) => {
                  const active = m.id === model.id;
                  const baseTag =
                    m.baseCrPerSec === null ? 'HYBRID' : `${m.baseCrPerSec} CR/S`;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModelId(m.id)}
                      aria-pressed={active}
                      className={`flex flex-col justify-between p-3.5 text-left ${
                        active
                          ? 'bg-[#D4F542]'
                          : 'bg-[#161A21] hover:bg-[#1E232C]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-bold px-1.5 py-0.5 ${
                            active
                              ? 'bg-[#0A0B0D] text-[#D4F542]'
                              : 'bg-[#111318] text-[#D4F542]'
                          }`}
                        >
                          {m.badge[lang]}
                        </span>
                        <span
                          className={`font-mono text-xs font-semibold ${
                            active ? 'text-[#0A0B0D]' : 'text-[#A8B1BD]'
                          }`}
                        >
                          {baseTag}
                        </span>
                      </div>
                      <div
                        className={`mt-2 text-sm font-bold ${
                          active ? 'text-[#0A0B0D]' : 'text-[#F2F4F7]'
                        }`}
                      >
                        {m.name}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#A8B1BD]">{model.note[lang]}</p>
            </div>

            {/* Step 3: Shooting Ratio / Stunt Retakes */}
            <div>
              <div className="mb-2.5 font-mono text-xs font-semibold text-[#A8B1BD]">
                {UI_COPY.calculator.step3Label[lang]}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {RETAKE_MODES.map((r) => {
                  const active = r.id === retake.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRetakeId(r.id)}
                      aria-pressed={active}
                      className={`p-3.5 text-left ${
                        active
                          ? 'bg-[#D4F542]'
                          : 'bg-[#161A21] hover:bg-[#1E232C]'
                      }`}
                    >
                      <div
                        className={`text-sm font-bold ${
                          active ? 'text-[#0A0B0D]' : 'text-[#F2F4F7]'
                        }`}
                      >
                        {r.label[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[#A8B1BD]">{retake.desc[lang]}</p>
            </div>
          </div>

          {/* Right Live Telemetry Readout (5 cols) */}
          <div className="bg-[#161A21] p-6 sm:p-8 border border-[rgba(242,244,247,0.14)] lg:col-span-5">
            <div className="font-mono text-xs font-semibold text-[#A8B1BD]">
              {UI_COPY.calculator.totalCreditsLabel[lang]}
            </div>
            <div className="mt-2 font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#D4F542] tabular-nums">
              {formatCredits(totalCredits, lang)} <span className="text-2xl text-[#F2F4F7]">CR</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-b border-[rgba(242,244,247,0.10)] py-4 font-mono">
              <div>
                <div className="text-[10px] text-[#A8B1BD]">
                  {UI_COPY.calculator.effRateLabel[lang]}
                </div>
                <div className="mt-1 text-base font-bold text-[#F2F4F7]">
                  {effectiveCrPerSec.toFixed(1)} CR / s
                </div>
              </div>
              <div>
                <div className="text-[10px] text-[#A8B1BD]">
                  {UI_COPY.calculator.runtimeLabel[lang]}
                </div>
                <div className="mt-1 text-base font-bold text-[#F2F4F7]">
                  {formatDurationFromSec(scale.seconds, lang)}
                </div>
              </div>
            </div>

            <div className="mt-5">
              <div className="text-xs font-semibold text-[#C4CCD6]">
                {UI_COPY.calculator.compareHeading[lang]}
              </div>
              <div className="mt-3 space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between bg-[#111318] px-3.5 py-2.5">
                  <span className="text-[#A8B1BD]">{UI_COPY.calculator.planPlusLabel[lang]}</span>
                  <span className="font-bold text-[#F2F4F7]">
                    {formatDurationFromSec(plusFinishedSec, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between bg-[#111318] px-3.5 py-2.5">
                  <span className="text-[#A8B1BD]">{UI_COPY.calculator.planUltraLabel[lang]}</span>
                  <span className="font-bold text-[#F2F4F7]">
                    {formatDurationFromSec(ultraFinishedSec, lang)}
                  </span>
                </div>
                <div className="flex items-center justify-between bg-[#111318] px-3.5 py-2.5 border-l-4 border-[#D4F542]">
                  <span className="text-[#F2F4F7] font-semibold">
                    {UI_COPY.calculator.planGrantLabel[lang]}
                  </span>
                  <span className="font-bold text-[#D4F542]">
                    {formatDurationFromSec(grantFinishedSec, lang)}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-[#111318] p-4">
              <div className="font-mono text-[11px] font-bold text-[#D4F542]">
                {UI_COPY.calculator.strategyTitle[lang]}
              </div>
              <p className="mt-1.5 text-xs sm:text-sm leading-[1.6] text-[#C4CCD6]">
                {UI_COPY.calculator.strategyBody[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
