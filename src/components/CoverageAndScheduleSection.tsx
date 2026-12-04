import React from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { PalmasMapComic, SparkleStarSvg } from './AmbientCleaningEffects';
import { WHATSAPP_URL } from './Navbar';

export function CoverageAndScheduleSection() {
  return (
    <section id="atendimento" className="py-16 sm:py-20 lg:py-24 bg-[#FFFDF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* SEÇÃO 4 — ÁREA DE ATENDIMENTO */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl p-6 sm:p-8 comic-panel flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#DB2777] mb-2">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Área de atendimento</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E1065]">
                Atendo em Palmas!
              </h2>

              <p className="mt-3 text-lg font-semibold text-[#5B21B6]">
                Regiões Norte e Sul de Palmas.
              </p>

              <p className="mt-2 text-[15px] leading-relaxed text-[#4C1D95]">
                Atendimento direto nas regiões Norte e Sul da capital, levando praticidade e
                capricho até o seu endereço.
              </p>
            </div>

            <div className="pt-2">
              <PalmasMapComic />
            </div>
          </motion.div>

          {/* SEÇÃO 5 — DISPONIBILIDADE */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF7FF] rounded-3xl p-6 sm:p-8 comic-panel-pink flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#6D28D9]">
                  <CalendarDays className="w-4 h-4" aria-hidden="true" />
                  <span>Disponibilidade</span>
                </div>
                <SparkleStarSvg className="w-5 h-5" />
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E1065]">
                Dias e horários
              </h2>

              <p className="mt-3 text-[15px] leading-relaxed text-[#4C1D95]">
                Organize sua semana com tranquilidade escolhendo o melhor dia para a sua faxina.
              </p>

              <ul className="mt-6 space-y-4">
                <li className="bg-white rounded-2xl p-4 border-2 border-[#2E1065] flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#EDE9FE] border-2 border-[#2E1065] flex items-center justify-center text-[#5B21B6] shrink-0"
                    aria-hidden="true"
                  >
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#6D28D9]">Dias de atendimento</p>
                    <p className="font-display text-lg font-bold text-[#2E1065]">
                      Segunda a sexta-feira.
                    </p>
                  </div>
                </li>

                <li className="bg-white rounded-2xl p-4 border-2 border-[#2E1065] flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#FCE7F3] border-2 border-[#2E1065] flex items-center justify-center text-[#BE185D] shrink-0"
                    aria-hidden="true"
                  >
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#DB2777]">Horário</p>
                    <p className="font-display text-lg font-bold text-[#2E1065] tabular-nums">
                      Das 8h às 16h.
                    </p>
                  </div>
                </li>

                <li className="bg-white rounded-2xl p-4 border-2 border-[#2E1065] flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-xl bg-[#FEF9C3] border-2 border-[#2E1065] flex items-center justify-center text-[#854D0E] shrink-0"
                    aria-hidden="true"
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#854D0E]">Reserva de horário</p>
                    <p className="font-display text-lg font-bold text-[#2E1065]">
                      Atendimento mediante agendamento.
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-semibold text-sm comic-button"
              >
                Consultar agenda no WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
