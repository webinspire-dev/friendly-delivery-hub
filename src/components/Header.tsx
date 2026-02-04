import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { MapPin, Menu } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground hidden sm:block">
              Livreur<span className="text-primary">ADM</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-primary transition-colors font-medium">
              {t('nav.home')}
            </a>
            <a href="#couriers" className="text-muted-foreground hover:text-primary transition-colors">
              {t('nav.couriers')}
            </a>
            <a href="#become" className="text-muted-foreground hover:text-primary transition-colors">
              {t('nav.becomeCourier')}
            </a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'fr' ? 'ar' : 'fr')}
              className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              {language === 'fr' ? 'العربية' : 'FR'}
            </button>

            <Button variant="default" size="sm" className="hidden sm:flex" asChild>
              <Link to="/courier/login">{t('nav.login')}</Link>
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                {t('nav.home')}
              </a>
              <a href="#couriers" className="text-muted-foreground hover:text-primary transition-colors py-2">
                {t('nav.couriers')}
              </a>
              <a href="#become" className="text-muted-foreground hover:text-primary transition-colors py-2">
                {t('nav.becomeCourier')}
              </a>
              <Button variant="default" size="sm" className="w-full mt-2" asChild>
                <Link to="/courier/login">{t('nav.login')}</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
