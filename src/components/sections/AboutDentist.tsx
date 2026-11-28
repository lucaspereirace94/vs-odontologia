import Image from 'next/image';
import { clinicConfig } from '@/config/clinic';

export default function AboutDentist() {
  return (
    <section id="sobre" className="py-20 bg-azul-claro/20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-azul-profundo text-sm font-semibold rounded-full border border-azul-pastel mb-4">
            Nossa Equipe
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-azul-profundo mb-4">
            Conheça as Profissionais
          </h2>
          <p className="text-cinza-azulado text-lg">
            Uma equipe unida pelo compromisso com o sorriso, o acolhimento e o bem-estar das crianças.
          </p>
        </div>

        <div className="space-y-10 max-w-5xl mx-auto">
          {clinicConfig.professionals.map((prof, index) => (
            <div 
              key={index} 
              className="bg-white rounded-3xl shadow-sm border border-azul-claro/50 p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start text-center sm:text-left transition-transform hover:-translate-y-1 duration-300"
            >
              {/* Foto com tamanho médio */}
              <div className="relative w-40 h-40 sm:w-52 sm:h-52 flex-shrink-0 rounded-2xl overflow-hidden border-4 border-white shadow-lg bg-azul-pastel/30">
                <Image
                  src={prof.imageAbout}
                  alt={`Foto profissional de ${prof.name}, ${prof.title}`}
                  fill
                  sizes="(max-width: 640px) 160px, 208px"
                  className="object-cover object-top"
                />
              </div>

              {/* Conteúdo do Card à direita */}
              <div className="flex-1 flex flex-col justify-center">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-azul-profundo mb-1">
                  {prof.name}
                </h3>
                <p className="text-dourado-suave font-semibold text-sm sm:text-base mb-4">
                  {prof.title} | {prof.cro}
                </p>
                <div className="w-16 h-0.5 bg-azul-pastel mb-4 mx-auto sm:mx-0" />
                <p className="text-cinza-azulado leading-relaxed text-sm sm:text-base">
                  {prof.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}