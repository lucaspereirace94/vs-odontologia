import { Heart, Shield, Sparkles, Stethoscope, Baby, Brain, User, Smile } from 'lucide-react';
import { clinicConfig } from '@/config/clinic';

const serviceIcons = [
  Stethoscope,
  Sparkles,
  Smile,
  Sparkles,
  Shield,
  Heart,
  Baby,
  Brain
];

export default function Services() {
  return (
    <section id="especialidades" className="py-20 bg-white">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-azul-claro/60 text-azul-profundo text-sm font-semibold rounded-full border border-azul-pastel mb-4">
            Nossos Serviços
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-azul-profundo mb-4">
            Cuidado completo para toda a família
          </h2>
          <p className="text-cinza-azulado text-lg">
            Oferecemos atendimento odontológico geral e humanizado, com tratamentos para adultos e crianças, sempre focados na prevenção e no bem-estar de cada paciente.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {clinicConfig.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];
            return (
              <div 
                key={index} 
                className="bg-azul-claro/20 p-6 rounded-2xl border border-azul-pastel/30 hover:border-azul-medio/50 transition-all hover:shadow-md group"
              >
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-azul-profundo" />
                </div>
                <h3 className="font-display font-semibold text-azul-profundo mb-2">
                  {service}
                </h3>
                <p className="text-cinza-azulado text-sm leading-relaxed">
                  Atendimento personalizado e acolhedor, respeitando o tempo e as necessidades de cada paciente.
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}