import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  AmbientCleaningEffects,
  SoapBubbleSvg,
  SparkleStarSvg,
  SprayBottleBadge,
  WhatsAppIcon,
} from './AmbientCleaningEffects';
import { WHATSAPP_URL } from './Navbar';

const MILKA_PORTRAIT_URL = '/src/assets/images/milka_sorrindo.png';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FAF7FF] to-[#FFFDF9] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b-2 border-[#2E1065]"
    >
      <AmbientCleaningEffects variant="light" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Headline, copy, and primary WhatsApp CTA */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-sm font-semibold text-[#6D28D9] tracking-wide mb-3">
              Milka Peixoto · Diarista em Palmas
            </p>

            <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[3.45rem] font-bold leading-[1.1] tracking-tight text-[#2E1065] text-balance max-w-2xl">
              Gosta da sua casa limpa, mas está sem tempo?
            </h1>

            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-[#4C1D95] max-w-xl">
              Deixe a limpeza comigo! Cuidado, carinho e capricho para deixar seu ambiente sempre
              agradável.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-[#DB2777] hover:bg-[#BE185D] text-white font-display font-bold text-base sm:text-lg tracking-wide comic-button whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>FALE COM A MILKA</span>
              </a>

              <a
                href="#servicos"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#5B21B6] hover:text-[#DB2777] underline underline-offset-4 decoration-2 py-2 whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Ver serviços</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DDD6FE] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#4C1D95]">
              <span>Regiões Norte e Sul de Palmas</span>
              <span aria-hidden="true" className="text-[#A78BFA]">
                ·
              </span>
              <span>Segunda a sexta, das 8h às 16h</span>
              <span aria-hidden="true" className="text-[#A78BFA]">
                ·
              </span>
              <span>Atendimento agendado</span>
            </div>
          </div>

          {/* Right column: Milka Peixoto portrait framed in Brazilian comic panel */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px]">
              {/* Subtle playful comic accents around the frame */}
              <div className="hidden sm:block absolute -top-5 -left-5 z-20" aria-hidden="true">
                <SprayBottleBadge className="w-12 h-12 -rotate-12" />
              </div>
              <div className="absolute -top-4 -right-3 z-20" aria-hidden="true">
                <SparkleStarSvg className="w-8 h-8" />
              </div>
              <div className="hidden sm:block absolute -bottom-4 -left-4 z-20" aria-hidden="true">
                <SoapBubbleSvg className="w-11 h-11" />
              </div>

              <div className="bg-white rounded-3xl overflow-hidden comic-panel-pink">
                <div className="aspect-square w-full bg-white relative overflow-hidden">
                  {!imgError ? (
                    <img
                      src={MILKA_PORTRAIT_URL}
                      alt="Milka Peixoto sorrindo com avental roxo, luvas amarelas, brincos de argola e bolhas de sabão"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EDE9FE] to-[#FBCFE8]">
                      <SprayBottleBadge className="w-16 h-16 mb-3" />
                      <p className="font-display text-2xl font-bold text-[#2E1065]">Milka Peixoto</p>
                      <p className="text-sm font-medium text-[#5B21B6] mt-1">
                        Cuidado e capricho em cada ambiente
                      </p>
                    </div>
                  )}
                </div>

                {/* Clean editorial nameplate below photo */}
                <div className="px-5 py-4 bg-[#FFFDF9] border-t-2 border-[#2E1065] flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold text-[#2E1065] leading-tight">
                      Milka Peixoto
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-[#6D28D9]">
                      Serviços de Diarista · Palmas
                    </p>
                  </div>
                  <SparkleStarSvg className="w-6 h-6 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
