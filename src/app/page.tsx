import Hero from '@/components/sections/Hero';
import AboutDentist from '@/components/sections/AboutDentist';
import Services from '@/components/sections/Services';
import TeaSection from '@/components/sections/TeaSection';
import Gallery from '@/components/sections/Gallery';
import Testimonials from '@/components/sections/Testimonials';
import ContactForm from '@/components/sections/ContactForm';

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutDentist />
      <Services />
      <TeaSection />
      <Gallery />
      <Testimonials />
      <ContactForm />
    </main>
  );
}