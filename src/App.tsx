import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { DessertModal } from './components/DessertModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { MenuSection } from './components/MenuSection';
import { PakizeSection } from './components/PakizeSection';
import { ReviewsSection } from './components/ReviewsSection';
import { DessertItem } from './data/tatlihaneData';

export default function App() {
  const [selectedDessert, setSelectedDessert] = useState<DessertItem | null>(
    null
  );

  return (
    <div className="min-h-screen bg-[#F6F0E5] text-[#231610]">
      <Header />

      <main>
        <HeroSection />
        <PakizeSection onSelectDessert={setSelectedDessert} />
        <MenuSection onSelectDessert={setSelectedDessert} />
        <AboutSection />
        <ReviewsSection />
        <InstagramSection />
        <ContactSection />
      </main>

      <Footer />

      <DessertModal
        dessert={selectedDessert}
        onClose={() => setSelectedDessert(null)}
      />
    </div>
  );
}
