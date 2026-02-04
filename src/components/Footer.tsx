import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">
                Livreur<span className="text-primary">ADM</span>
              </span>
            </div>
            <p className="text-background/70 max-w-sm">
              La plateforme de mise en relation entre clients et livreurs locaux au Maroc.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-primary transition-colors">{t('nav.home')}</a></li>
              <li><a href="#couriers" className="hover:text-primary transition-colors">{t('nav.couriers')}</a></li>
              <li><a href="#become" className="hover:text-primary transition-colors">{t('nav.becomeCourier')}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Légal</h4>
            <ul className="space-y-2 text-background/70">
              <li><a href="#" className="hover:text-primary transition-colors">{t('footer.about')}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t('footer.contact')}</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">{t('footer.terms')}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-10 pt-6 text-center text-sm text-background/50">
          © 2024 Livreur Autour de Moi. {t('footer.rights')}.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
