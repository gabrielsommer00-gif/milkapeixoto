import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone } from 'lucide-react';
import { AmbientCleaningEffects, SparkleStarSvg, WhatsAppIcon } from './AmbientCleaningEffects';
import { WHATSAPP_URL } from './Navbar';

const MILKA_CONTACT_URL = '/src/assets/images/milka_materiais.png';

export function ContactAndFooter() {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* SEÇÃO 6 — CONTATO */}
      <section id="contato" className="pb-16 sm:pb-20 lg:pb-24 pt-4 bg-[#FFFDF9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] bg-[#4C1D95] border-2 border-[#2E1065] shadow-[6px_6px_0px_#DDD6FE] px-6 py-10 sm:px-12 sm:py-14 text-white"
          >
            <AmbientCleaningEffects variant="dark" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
                <div className="mb-4" aria-hidden="true">
                  <SparkleStarSvg className="w-8 h-8" />
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance leading-tight">
                  Sua casa merece esse cuidado!
                </h2>

                <p className="mt-4 text-base sm:text-lg text-[#EDE9FE] max-w-xl leading-relaxed">
                  Chame no WhatsApp para consultar disponibilidade e agendar a sua faxina nas regiões
                  Norte e Sul de Palmas.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center md:items-start gap-4 w-full sm:w-auto">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#EC4899] hover:bg-[#DB2777] text-white font-display font-bold text-base sm:text-lg tracking-wide comic-button whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FEF08A]"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>AGENDAR MINHA FAXINA</span>
                  </a>
                </div>

                <a
                  href="tel:+5563985128539"
                  className="mt-6 inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#FEF08A] hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>(63) 98512-8539</span>
                </a>
              </div>

              <div className="md:col-span-5 flex justify-center md:justify-end">
                <div className="w-full max-w-[270px] bg-white rounded-3xl overflow-hidden comic-panel-pink">
                  <div className="aspect-[3/4] w-full bg-white overflow-hidden">
                    {!imgError ? (
                      <img
                        src={MILKA_CONTACT_URL}
                        alt="Milka Peixoto sorrindo segurando cesta com materiais de limpeza"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-contain"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F5F0FF] text-[#2E1065]">
                        <SparkleStarSvg className="w-10 h-10 mb-2" />
                        <p className="font-display font-bold">Milka Peixoto</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. RODAPÉ */}
      <footer className="bg-[#FFFDF9] border-t-2 border-[#2E1065] py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-[#2E1065]">
              Milka Peixoto — Serviços de Diarista.
            </p>
            <p className="text-sm text-[#4C1D95] mt-1">
              Atendimento em Palmas, regiões Norte e Sul.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#5B21B6]">
            <a href="#servicos" className="hover:text-[#DB2777] transition-colors">
              Serviços
            </a>
            <a href="#diferenciais" className="hover:text-[#DB2777] transition-colors">
              Diferenciais
            </a>
            <a href="#atendimento" className="hover:text-[#DB2777] transition-colors">
              Atendimento
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#DB2777] transition-colors tabular-nums"
            >
              WhatsApp: (63) 98512-8539
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
