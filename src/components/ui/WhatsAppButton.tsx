'use client';

import { useState } from 'react';
import { clinicConfig } from '@/config/clinic';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const instagramUrl = clinicConfig.social.instagram;

  const handleProfessionalClick = (profName: string, profNumber: string) => {
    const message = `Olá! Gostaria de agendar uma avaliação com a ${profName} na VS Odontologia.`;
    const url = `https://wa.me/${profNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {/* Menu de Seleção de Profissional */}
      {isOpen && (
        <div className="bg-white p-4 rounded-2xl shadow-2xl border border-azul-claro mb-2 w-72 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <p className="text-sm font-semibold text-azul-profundo mb-3 text-center">
            Com qual profissional deseja falar?
          </p>
          <div className="flex flex-col gap-2">
            {clinicConfig.professionals.map((prof, index) => (
              <button
                key={index}
                onClick={() => handleProfessionalClick(prof.name, prof.whatsappNumber)}
                className="w-full text-left px-4 py-3 rounded-xl bg-azul-claro/30 hover:bg-azul-medio/20 text-azul-profundo font-medium text-sm transition-all border border-azul-claro hover:border-azul-medio flex flex-col"
              >
                <span className="font-bold">{prof.name}</span>
                <span className="text-xs text-cinza-azulado font-normal">{prof.cro}</span>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="mt-3 w-full text-xs text-cinza-azulado hover:text-azul-profundo text-center py-1"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Botão do Instagram */}
      <a
        href={instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 hover:from-yellow-500 hover:via-red-600 hover:to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Siga-nos no Instagram"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      </a>

      {/* Botão do WhatsApp (Abre o menu) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Contato via WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </button>

    </div>
  );
}