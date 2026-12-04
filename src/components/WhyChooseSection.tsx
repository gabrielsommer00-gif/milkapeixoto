import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Clock, Sparkles, HeartHandshake, CalendarCheck } from 'lucide-react';
import { SoapBubbleSvg, SparkleStarSvg } from './AmbientCleaningEffects';

const MILKA_APPROVAL_URL = '/src/assets/images/milka_aprovacao.png';

const REASONS = [
  {
    title: 'Pontualidade',
    description: 'Chegada no horário combinado, respeitando o seu tempo e a sua rotina.',
    icon: Clock,
    accentBg: 'bg-[#EDE9FE]',
    accentText: 'text-[#5B21B6]',
  },
  {
    title: 'Organização',
    description: 'Limpeza planejada cômodo por cômodo para deixar tudo em ordem.',
    icon: Sparkles,
    accentBg: 'bg-[#FCE7F3]',
    accentText: 'text-[#BE185D]',
  },
  {
    title: 'Zelo e cuidado',
    description: 'Atenção e carinho com seus móveis, objetos e detalhes do ambiente.',
    icon: HeartHandshake,
    accentBg: 'bg-[#FEF9C3]',
    accentText: 'text-[#854D0E]',
  },
  {
    title: 'Atendimento com agendamento',
    description: 'Dia e horário reservados especialmente para você via WhatsApp.',
    icon: CalendarCheck,
    accentBg: 'bg-[#EDE9FE]',
    accentText: 'text-[#5B21B6]',
  },
];

export function WhyChooseSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 bg-[#F5F0FF] border-y-2 border-[#2E1065]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Original comic illustration */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative order-2 lg:order-1"
          >
            <div className="hidden sm:block absolute -top-4 -right-3 z-10" aria-hidden="true">
              <SparkleStarSvg className="w-7 h-7" />
            </div>
            <div className="hidden sm:block absolute -bottom-4 -left-4 z-10" aria-hidden="true">
              <SoapBubbleSvg className="w-10 h-10" />
            </div>

            <div className="max-w-[360px] mx-auto bg-white rounded-3xl overflow-hidden comic-panel-pink">
              <div className="aspect-[3/4] w-full bg-white overflow-hidden">
                {!imgError ? (
                  <img
                    src={MILKA_APPROVAL_URL}
                    alt="Milka Peixoto sorrindo com avental roxo e luvas amarelas fazendo sinal de aprovação"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#EDE9FE]">
                    <HeartHandshake className="w-12 h-12 text-[#6D28D9] mb-2" />
                    <p className="font-display font-bold text-[#2E1065]">
                      Pontualidade, organização e carinho
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* 4 Pillars */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-sm font-semibold text-[#DB2777] mb-2">Por que me contratar?</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E1065] text-balance">
              Confiança e capricho em cada visita
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#4C1D95] max-w-2xl">
              Um atendimento próximo, responsável e cuidadoso para você chegar em casa e sentir a
              diferença.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {REASONS.map((reason, idx) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="bg-white rounded-2xl p-5 comic-panel flex items-start gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl border-2 border-[#2E1065] ${reason.accentBg} ${reason.accentText} flex items-center justify-center shrink-0`}
                      aria-hidden="true"
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#2E1065] leading-snug">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4C1D95]">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
