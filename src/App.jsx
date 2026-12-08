import { useState, useCallback } from 'react';
import CurtainIntro from './components/CurtainIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import AmbientDrift from './components/AmbientDrift';
import CustomCursor from './components/CustomCursor';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [introFinished, setIntroFinished] = useState(false);

  const handleBookService = useCallback((serviceName) => {
    setSelectedService(serviceName);
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F2E8] text-[#28251F]">
      {!introFinished && <CurtainIntro onComplete={handleIntroComplete} />}
      <AmbientDrift />
      <CustomCursor />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services onBookService={handleBookService} />
        <Gallery />
        <Contact
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
