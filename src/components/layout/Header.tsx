'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown } from 'lucide-react';
import { clinicConfig } from '@/config/clinic';

const navLinks = [
  { name: 'Início', href: '#inicio' },
  { name: 'Sobre', href: '#sobre' },
  { name: 'Especialidades', href: '#especialidades' },
  { name: 'Atendimento TEA', href: '#tea' },
  { name: 'Consultório', href: '#consultorio' },
  { name: 'Contato', href: '#contato' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfessionalMenuOpen, setIsProfessionalMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Fecha o dropdown ao clicar fora dele
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfessionalMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleProfessionalClick = (profName: string, profNumber: string) => {
    const message = `Olá! Gostaria de agendar uma avaliação com a ${profName} na VS Odontologia.`;
    const url = `https://wa.me/${profNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsProfessionalMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-azul-claro/50 transition-all duration-300">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logotipo */}
          <Link href="#inicio" className="flex-shrink-0">
            <Image
              src="/brand/logo.png"
              alt={`Logotipo ${clinicConfig.name}`}
              width={180}
              height={54}
              priority
              className="h-12 w-auto"
            />
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-cinza-azulado hover:text-azul-profundo transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}

            {/* Botão Agendar com Dropdown de Profissionais */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsProfessionalMenuOpen(!isProfessionalMenuOpen)}
                className="btn-primary text-sm py-2.5 px-5 flex items-center gap-2"
                aria-expanded={isProfessionalMenuOpen}
                aria-haspopup="true"
              >
                Agendar consulta
                <ChevronDown 
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isProfessionalMenuOpen ? 'rotate-180' : ''
                  }`} 
                />
              </button>

              {/* Dropdown de Seleção de Profissional */}
              {isProfessionalMenuOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-azul-claro overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  {/* Cabeçalho do Dropdown */}
                  <div className="bg-azul-claro/30 px-4 py-3 border-b border-azul-claro">
                    <p className="text-sm font-semibold text-azul-profundo text-center">
                      Escolha a profissional
                    </p>
                    <p className="text-xs text-cinza-azulado text-center mt-0.5">
                      Você será direcionado ao WhatsApp
                    </p>
                  </div>

                  {/* Lista de Profissionais */}
                  <div className="p-2">
                    {clinicConfig.professionals.map((prof, index) => (
                      <button
                        key={index}
                        onClick={() => handleProfessionalClick(prof.name, prof.whatsappNumber)}
                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-azul-claro/30 text-azul-profundo transition-all flex items-center gap-3 group"
                      >
                        {/* Avatar com iniciais */}
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-azul-medio to-azul-profundo flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-sm">
                            {prof.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                          </span>
                        </div>

                        {/* Informações */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm group-hover:text-azul-medio transition-colors">
                            {prof.name}
                          </p>
                          <p className="text-xs text-cinza-azulado">
                            {prof.title} • {prof.cro}
                          </p>
                        </div>

                        {/* Ícone de seta */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cinza-azulado group-hover:text-green-500 transition-colors flex-shrink-0">
                          <path d="M7 17L17 7M17 7H7M17 7V17"/>
                        </svg>
                      </button>
                    ))}
                  </div>

                  {/* Rodapé do Dropdown */}
                  <div className="border-t border-azul-claro px-4 py-2 bg-off-white">
                    <p className="text-[10px] text-cinza-azulado text-center">
                      Agendamento via WhatsApp • Resposta rápida
                    </p>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Botão Menu Mobile */}
          <button
            className="lg:hidden p-2 text-azul-profundo hover:bg-azul-claro rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Menu Mobile Expansível */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-azul-claro/50 animate-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-base font-medium text-cinza-azulado hover:text-azul-profundo hover:bg-azul-claro/50 px-3 py-2 rounded-lg transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              {/* Seleção de Profissional no Mobile */}
              <div className="px-3 pt-2 border-t border-azul-claro">
                <p className="text-xs font-semibold text-azul-profundo mb-2 px-1">
                  Agendar com:
                </p>
                <div className="flex flex-col gap-2">
                  {clinicConfig.professionals.map((prof, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        handleProfessionalClick(prof.name, prof.whatsappNumber);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-3 rounded-xl bg-azul-claro/30 hover:bg-azul-medio/20 text-azul-profundo font-medium text-sm transition-all border border-azul-claro flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-azul-medio to-azul-profundo flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-xs">
                          {prof.name.split(' ').slice(1, 3).map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm">{prof.name}</p>
                        <p className="text-xs text-cinza-azulado">{prof.cro}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}