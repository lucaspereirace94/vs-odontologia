import Image from 'next/image';
import Link from 'next/link';
import { clinicConfig } from '@/config/clinic';

export default function Hero() {
  const professionalNames = clinicConfig.professionals.map(p => p.name).join(' e ');
  const draValessa = clinicConfig.professionals[0];
  const draVanessa = clinicConfig.professionals[1];

  return (
    <section id="inicio" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      {/* Elementos decorativos de fundo */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-azul-claro/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-dourado-claro/30 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Coluna de Texto */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="inline-block px-4 py-1.5 bg-azul-claro/60 text-azul-profundo text-sm font-semibold rounded-full border border-azul-pastel">
                Odontopediatria Humanizada em Fortaleza
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-azul-profundo leading-tight">
                Cuidar do sorriso infantil começa com{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-azul-profundo to-azul-medio">
                  acolhimento.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-cinza-azulado leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Odontopediatria com atenção individualizada, respeito ao tempo de cada criança e cuidado humanizado para cada família, conduzido por {professionalNames}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#contato" className="btn-primary text-base">
                Agendar uma consulta
              </a>
              <Link href="#sobre" className="btn-secondary text-base">
                Conheça nossa equipe
              </Link>
            </div>

            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3 text-sm text-cinza-azulado">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-azul-pastel border-2 border-white flex items-center justify-center text-xs font-bold text-azul-profundo">VS</div>
                <div className="w-8 h-8 rounded-full bg-dourado-claro border-2 border-white flex items-center justify-center text-xs font-bold text-azul-profundo">★</div>
              </div>
              <p>Atendimento especializado e registrado</p>
            </div>
          </div>

          {/* Coluna de Imagens - LADO A LADO */}
          <div className="relative mx-auto lg:ml-auto w-full max-w-lg">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              
              {/* Foto da Dra. Valessa */}
              <div className="relative">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-azul-claro/30">
                  <Image
                    src={draValessa.image}
                    alt={`Foto profissional de ${draValessa.name}, ${draValessa.title}`}
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="mt-3 text-center">
                  <p className="font-display font-bold text-sm text-azul-profundo leading-tight">
                    {draValessa.name.split(' ').slice(0, 2).join(' ')}
                  </p>
                  <p className="text-xs text-dourado-suave font-medium mt-0.5">
                    {draValessa.cro}
                  </p>
                </div>
              </div>

              {/* Foto da Dra. Vanessa */}
              <div className="relative mt-8">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border-4 border-white bg-azul-claro/30">
                  <Image
                    src={draVanessa.image}
                    alt={`Foto profissional de ${draVanessa.name}, ${draVanessa.title}`}
                    fill
                    sizes="(max-width: 768px) 45vw, 22vw"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div className="mt-3 text-center">
                  <p className="font-display font-bold text-sm text-azul-profundo leading-tight">
                    {draVanessa.name.split(' ').slice(0, 2).join(' ')}
                  </p>
                  <p className="text-xs text-dourado-suave font-medium mt-0.5">
                    {draVanessa.cro}
                  </p>
                </div>
              </div>

            </div>

            {/* Elementos decorativos dourados */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-dourado-claro/30 rounded-full -z-10" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-4 border-dourado-suave/40 rounded-2xl -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}