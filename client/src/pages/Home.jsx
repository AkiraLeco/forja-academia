import { useEffect } from 'react';
import Hero from '../components/Hero.jsx';
import About from '../components/About.jsx';
import Structure from '../components/Structure.jsx';
import Modalities from '../components/Modalities.jsx';
import Plans from '../components/Plans.jsx';
import Team from '../components/Team.jsx';
import Testimonials from '../components/Testimonials.jsx';
import Gallery from '../components/Gallery.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  useEffect(() => {
    document.title = 'FORJA Academia | Supere seus limites. Construa sua melhor versão.';
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Structure />
      <Modalities />
      <Plans />
      <Team />
      <Testimonials />
      <Gallery />
      <Contact />
    </>
  );
}
