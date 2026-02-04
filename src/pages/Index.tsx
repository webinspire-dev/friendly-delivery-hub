import { LanguageProvider } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CouriersSection from '@/components/CouriersSection';
import BecomeSection from '@/components/BecomeSection';
import Footer from '@/components/Footer';
import LanguagePopup from '@/components/LanguagePopup';

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <LanguagePopup />
        <Header />
        <main>
          <HeroSection />
          <CouriersSection />
          <BecomeSection />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
};

export default Index;
