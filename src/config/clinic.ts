export const clinicConfig = {
  name: "VS Odontologia",
  
  // Array de profissionais da clínica
  professionals: [
    {
      name: "Dra. Valessa Sabino",
      cro: "CRO-CE 16284",
      title: "Odontopediatra",
      whatsappNumber: "5585998297330",
      image: "/images/dentista-valessa.webp", // Foto usada no Hero
      imageAbout: "/images/dentista-valessa2.webp", // Foto usada na seção Sobre
      bio: "Com uma trajetória dedicada à saúde bucal infantil, a Dra. Valessa acredita que o consultório deve ser um espaço de construção de confiança. Sua abordagem une conhecimento técnico a uma profunda sensibilidade humana, especialmente no cuidado com crianças no espectro autista."
    },
    {
      name: "Dra. Vanessa Fernandes",
      cro: "CRO-CE 18772",
      title: "Odontopediatra",
      whatsappNumber: "5585992160117",
      image: "/images/dentista-vanessa.webp", // Foto usada no Hero
      imageAbout: "/images/dentista-vanessa2.webp", // Foto usada na seção Sobre
      bio: "A Dra. Vanessa traz um olhar atento e acolhedor para a odontopediatria. Focada no desenvolvimento saudável e na prevenção, ela garante que cada criança se sinta segura e confortável, transformando a experiência odontológica em um momento positivo e sem traumas."
    }
  ],

  contact: {
    whatsappNumber: "5585998297330",
    whatsappDisplay: "(85) 99829-7330",
    email: "valessa.sabino@vsodontologia.com.br",
  },
  location: {
    address: "Rua Cesário Lange, 696 – Messejana",
    city: "Fortaleza",
    state: "CE",
    zipCode: "60841-220",
    fullAddress: "Rua Cesário Lange, 696 – Messejana, Fortaleza – CE | CEP 60841-220",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Cesário+Lange,+696,+Messejana,+Fortaleza+-+CE",
  },
  hours: {
    weekdays: "Segunda a Sexta, das 08h às 18h",
    saturday: "Sábado, das 08h às 14h",
    sunday: "Domingo: Fechado",
  },
  services: [
    "Primeira consulta odontopediátrica",
    "Prevenção e acompanhamento",
    "Orientação de higiene bucal",
    "Avaliação e tratamento de cáries",
    "Atendimento de crianças com ansiedade ou medo do dentista",
    "Atendimento especializado para crianças com TEA",
  ],
  social: {
    instagram: "https://www.instagram.com/consultoriovsodontologia",
  },
};