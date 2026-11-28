import Image from 'next/image';

const galleryImages = [
  {
    id: 1,
    title: "Fachada da Clínica",
    description: "Entrada acolhedora da VS Odontologia em Messejana",
    src: "/images/fachada.webp",
  },
  {
    id: 2,
    title: "Recepção",
    description: "Ambiente confortável para espera das famílias",
    src: "/images/recepcao.webp",
  },
  {
    id: 3,
    title: "Consultório Odontológico",
    description: "Equipamentos modernos e higienizados",
    src: "/images/consultorio-01.webp",
  },
  {
    id: 4,
    title: "Ambiente Infantil",
    description: "Espaço lúdico e acolhedor para crianças",
    src: "/images/ambiente-infantil.webp",
  },
  {
    id: 5,
    title: "Detalhes da Decoração",
    description: "Cuidado em cada elemento do espaço",
    src: "/images/detalhes.webp",
  },
  {
    id: 6,
    title: "Estrutura Completa",
    description: "Consultório preparado para atendimento humanizado",
    src: "/images/consultorio-02.webp",
  }
];

export default function Gallery() {
  return (
    <section id="consultorio" className="py-20 bg-azul-claro/20">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-white text-azul-profundo text-sm font-semibold rounded-full border border-azul-pastel mb-4">
            Nosso Espaço
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-azul-profundo mb-4">
            Conheça o consultório da VS Odontologia
          </h2>
          <p className="text-cinza-azulado text-lg">
            Um ambiente pensado para proporcionar conforto, segurança e uma experiência positiva para crianças e famílias.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 bg-azul-profundo/5"
            >
              {/* Container com altura fixa uniforme - todas as fotos terão o mesmo tamanho */}
              <div className="relative h-64 sm:h-72 w-full">
                <Image
                  src={image.src}
                  alt={image.description}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Gradiente escuro permanente na parte inferior */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-azul-profundo via-azul-profundo/80 to-transparent p-4 pt-12">
                  <p className="text-white font-semibold text-sm drop-shadow-md">
                    {image.title}
                  </p>
                  <p className="text-white/90 text-xs mt-1 drop-shadow-md">
                    {image.description}
                  </p>
                </div>

                {/* Overlay dourado sutil no hover */}
                <div className="absolute inset-0 bg-dourado-suave/0 group-hover:bg-dourado-suave/10 transition-colors duration-300 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}