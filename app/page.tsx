import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { AdventureGallery } from '@/components/AdventureGallery';
import { Experience } from '@/components/Experience';
import { Testimonials } from '@/components/Testimonials';
import { Blog } from '@/components/Blog';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navigation darkMode={true} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AdventureGallery />
      <Experience />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </>
  );
}
