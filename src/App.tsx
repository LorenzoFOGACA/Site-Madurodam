import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HistorySection } from './components/HistorySection';
import { LocationSection } from './components/LocationSection';
import { MenuSection } from './components/MenuSection';
import { ServiceInfoSection } from './components/ServiceInfoSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <HistorySection />
        <MenuSection />
        <GallerySection />
        <ServiceInfoSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

export default App;
