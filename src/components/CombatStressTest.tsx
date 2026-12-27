import React from 'react';
import { Lang, UI_COPY } from '../i18n/content';

interface CombatStressTestProps {
  lang: Lang;
}

export const CombatStressTest: React.FC<CombatStressTestProps> = ({ lang }) => {
  return (
    <section
      id="systems"
      className="border-b border-[rgba(242,244,247,0.10)] bg-[#111318] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end pb-12 border-b border-[rgba(242,244,247,0.10)]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 font-mono text-xs text-[#D4F542]">
              <span className="bg-[#161A21] px-2 py-0.5 font-bold text-[#D4F542]">
                {UI_COPY.combat.sectionNum}
              </span>
              <span>{UI_COPY.combat.kicker[lang]}</span>
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#F2F4F7]">
              {UI_COPY.combat.heading[lang]}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[62ch] text-base sm:text-[17px] leading-[1.65] text-[#C4CCD6]">
              {UI_COPY.combat.intro[lang]}
            </p>
          </div>
        </div>

        <div className="divide-y divide-[rgba(242,244,247,0.10)]">
          {UI_COPY.combat.systems.map((sys, idx) => {
            const reverseDesktop = idx === 1;
            return (
              <div
                key={sys.name}
                className="grid grid-cols-1 gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
              >
                <div
                  className={`lg:col-span-6 ${reverseDesktop ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0A0B0D] border border-[rgba(242,244,247,0.12)]">
                    <img
                      src={sys.still}
                      alt={sys.name}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute bottom-2.5 left-2.5 bg-[#0A0B0D]/90 px-2.5 py-1 font-mono text-[11px] text-[#F2F4F7]">
                      {sys.tc[lang]}
                    </div>
                  </div>
                </div>

                <div
                  className={`lg:col-span-6 ${reverseDesktop ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="font-mono text-xs font-semibold tracking-wider text-[#A8B1BD]">
                    {sys.code[lang]}
                  </div>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#F2F4F7]">
                    {sys.name}
                  </h3>
                  <p className="mt-3 max-w-[62ch] text-base sm:text-[17px] leading-[1.65] text-[#C4CCD6]">
                    {sys.desc[lang]}
                  </p>
                  <div className="mt-5 bg-[#161A21] border-l-4 border-[#D4F542] px-4 py-3 text-sm font-medium text-[#F2F4F7]">
                    {sys.aiTest[lang]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
