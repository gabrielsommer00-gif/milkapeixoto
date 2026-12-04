import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './AmbientCleaningEffects';

export const WHATSAPP_URL = 'https://wa.me/5563985128539';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Atendimento', href: '#atendimento' },
  { label: 'Contato', href: '#contato' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-sm border-b-2 border-[#2E1065]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#2E1065] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB2777] rounded"
        >
          Milka Peixoto
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#4C1D95] hover:text-[#DB2777] hover:underline underline-offset-4 decoration-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB2777] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#DB2777] hover:bg-[#BE185D] text-white font-semibold text-sm comic-button whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E1065]"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Fale com a Milka</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border-2 border-[#2E1065] bg-[#EDE9FE] text-[#2E1065] hover:bg-[#DDD6FE] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DB2777]"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t-2 border-[#2E1065] bg-[#FFFDF9] px-4 py-4 space-y-2">
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-semibold text-[#2E1065] hover:bg-[#F5F0FF] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#DB2777] text-white font-bold text-sm comic-button"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>FALE COM A MILKA</span>
          </a>
        </div>
      )}
    </header>
  );
}
