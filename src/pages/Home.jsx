import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import Process from '../components/Process';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import AreasWeServe from '../components/AreasWeServe';
import TrustBar from '../components/TrustBar';
import { usePageHead } from '../utils/usePageHead.js';

export default function Home() {
  usePageHead('/');

  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <AreasWeServe />
      <WhyChooseUs />
      <Process />
      <Team />
      <Testimonials />
      <FAQ />
      <Contact />
    </>
  );
}
