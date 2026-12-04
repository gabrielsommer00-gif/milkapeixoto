import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Home, Building2, Briefcase } from 'lucide-react';
import { WHATSAPP_URL } from './Navbar';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  fallbackIcon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'casas',
    title: 'Limpeza de casas',
    description:
      'Cuidado completo para salas, quartos, cozinha, banheiros e áreas externas, deixando o lar leve e acolhedor para toda a família.',
    imageUrl: '/src/assets/images/milka_sala.png',
    imageAlt:
      'Milka Peixoto de avental roxo e luvas amarelas organizando as almofadas do sofá em uma sala limpa',
    fallbackIcon: <Home className="w-10 h-10 text-[#6D28D9]" />,
  },
  {
    id: 'apartamentos',
    title: 'Limpeza de apartamentos',
    description:
      'Limpeza detalhada e organizada para espaços integrados, cozinha, banheiros e sacada, valorizando cada cantinho do seu apartamento.',
    imageUrl: '/src/assets/images/milka_produtos.png',
    imageAlt:
      'Milka Peixoto utilizando borrifador e pano de limpeza na limpeza de um apartamento',
    fallbackIcon: <Building2 className="w-10 h-10 text-[#DB2777]" />,
  },
  {
    id: 'escritorios',
    title: 'Limpeza de escritórios',
    description:
      'Manutenção e organização de salas, mesas, recepção e vidros para um ambiente de trabalho sempre limpo e agradável.',
    imageUrl: '/src/assets/images/milka_escritorio_limpeza.png',
    imageAlt:
      'Milka Peixoto limpando mesas e equipamentos em um escritório organizado',
    fallbackIcon: <Briefcase className="w-10 h-10 text-[#6D28D9]" />,
  },
];

function ServiceCard({ item, index }: { item: ServiceItem; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl overflow-hidden comic-panel flex flex-col"
    >
      <div className="aspect-[4/5] w-full bg-white border-b-2 border-[#2E1065] overflow-hidden">
        {!imgError ? (
          <img
            src={item.imageUrl}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#F5F0FF] p-6">
            {item.fallbackIcon}
            <span className="font-display font-bold text-[#2E1065]">{item.title}</span>
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div>
          <h3 className="font-display text-2xl font-bold text-[#2E1065]">{item.title}</h3>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#4C1D95]">{item.description}</p>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#DB2777] hover:text-[#9D174D] transition-colors w-fit group"
        >
          <span>Agendar pelo WhatsApp</span>
          <ArrowRight
            className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.article>
  );
}

export function ServicesSection() {
  return (
    <section id="servicos" className="py-16 sm:py-20 lg:py-24 bg-[#FFFDF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#DB2777] mb-2">Serviços</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#2E1065] text-balance">
            Cuidado sob medida para cada ambiente
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#4C1D95]">
            Atendimento dedicado para residências e espaços de trabalho, sempre com atenção aos
            detalhes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} item={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
