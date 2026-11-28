import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { clinicConfig } from "@/config/clinic";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { Analytics } from "@vercel/analytics/next";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"]
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"]
});

const docNames = clinicConfig.professionals.map(p => p.name).join(' e ');

export const metadata: Metadata = {
  title: `${docNames} | ${clinicConfig.name} - Clínica Odontológica em Fortaleza`,
  description: `Clínica odontológica geral em Messejana, Fortaleza. Atendimento humanizado para adultos e crianças, com cuidado especializado para pacientes com TEA.`,
  keywords: ["dentista fortaleza", "clínica odontológica messejana", "atendimento TEA fortaleza", "odontologia geral", "VS Odontologia", docNames],
  authors: clinicConfig.professionals.map(p => ({ name: p.name })),
  openGraph: {
    title: `${clinicConfig.name} | Odontologia Humanizada`,
    description: `Cuidar do seu sorriso é o nosso compromisso. Atendimento geral para adultos e crianças em Fortaleza - CE.`,
    locale: "pt_BR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "name": clinicConfig.name,
  "image": "https://vsodontologia.com.br/brand/logo.png",
  "telephone": clinicConfig.contact.whatsappDisplay,
  "email": clinicConfig.contact.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": clinicConfig.location.address,
    "addressLocality": clinicConfig.location.city,
    "addressRegion": clinicConfig.location.state,
    "postalCode": clinicConfig.location.zipCode,
    "addressCountry": "BR"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "08:00",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:00",
      "closes": "14:00"
    }
  ],
  "priceRange": "$$"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${inter.variable}`}>
      <body className="font-sans antialiased text-[var(--color-azul-profundo)] bg-[var(--color-off-white)]">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}