import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'fr' | 'ar';
type Direction = 'ltr' | 'rtl';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  showLanguagePopup: boolean;
  setShowLanguagePopup: (show: boolean) => void;
}

const translations: Record<Language, Record<string, string>> = {
  fr: {
    'hero.title': 'Trouvez un livreur près de chez vous',
    'hero.subtitle': 'Rapide, local et fiable',
    'hero.cta': 'Rechercher un livreur',
    'hero.selectCity': 'Choisir une ville',
    'nav.home': 'Accueil',
    'nav.couriers': 'Livreurs',
    'nav.becomeCourier': 'Devenir livreur',
    'nav.login': 'Connexion',
    'courier.available': 'Disponible',
    'courier.unavailable': 'Indisponible',
    'courier.contact': 'Contacter',
    'courier.viewProfile': 'Voir le profil',
    'courier.deliveries': 'livraisons',
    'courier.verified': 'Vérifié',
    'become.title': 'Devenez livreur partenaire',
    'become.subtitle': 'Rejoignez notre réseau de livreurs et augmentez vos revenus',
    'become.cta': 'Commencer maintenant',
    'become.benefit1': 'Choisissez vos zones',
    'become.benefit2': 'Gérez votre disponibilité',
    'become.benefit3': 'Revenus flexibles',
    'footer.rights': 'Tous droits réservés',
    'footer.about': 'À propos',
    'footer.contact': 'Contact',
    'footer.terms': 'Conditions',
    'cities.casablanca': 'Casablanca',
    'cities.rabat': 'Rabat',
    'cities.marrakech': 'Marrakech',
    'cities.tanger': 'Tanger',
    'cities.fes': 'Fès',
    'vehicle.moto': 'Moto',
    'vehicle.velo': 'Vélo',
    'vehicle.voiture': 'Voiture',
    'language.choose': 'Choisissez votre langue',
    'couriers.title': 'Livreurs disponibles',
    'couriers.subtitle': 'Trouvez le livreur idéal pour vos besoins',
  },
  ar: {
    'hero.title': 'ابحث عن موصل بالقرب منك',
    'hero.subtitle': 'سريع، محلي وموثوق',
    'hero.cta': 'البحث عن موصل',
    'hero.selectCity': 'اختر مدينة',
    'nav.home': 'الرئيسية',
    'nav.couriers': 'الموصلون',
    'nav.becomeCourier': 'كن موصلاً',
    'nav.login': 'تسجيل الدخول',
    'courier.available': 'متاح',
    'courier.unavailable': 'غير متاح',
    'courier.contact': 'تواصل',
    'courier.viewProfile': 'عرض الملف',
    'courier.deliveries': 'توصيلات',
    'courier.verified': 'موثق',
    'become.title': 'انضم كموصل شريك',
    'become.subtitle': 'انضم إلى شبكتنا من الموصلين وزد دخلك',
    'become.cta': 'ابدأ الآن',
    'become.benefit1': 'اختر مناطقك',
    'become.benefit2': 'تحكم في توفرك',
    'become.benefit3': 'دخل مرن',
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.about': 'من نحن',
    'footer.contact': 'اتصل بنا',
    'footer.terms': 'الشروط',
    'cities.casablanca': 'الدار البيضاء',
    'cities.rabat': 'الرباط',
    'cities.marrakech': 'مراكش',
    'cities.tanger': 'طنجة',
    'cities.fes': 'فاس',
    'vehicle.moto': 'دراجة نارية',
    'vehicle.velo': 'دراجة هوائية',
    'vehicle.voiture': 'سيارة',
    'language.choose': 'اختر لغتك',
    'couriers.title': 'الموصلون المتاحون',
    'couriers.subtitle': 'اعثر على الموصل المثالي لاحتياجاتك',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('fr');
  const [showLanguagePopup, setShowLanguagePopup] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language | null;
    if (savedLanguage) {
      setLanguageState(savedLanguage);
    } else {
      setShowLanguagePopup(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    setShowLanguagePopup(false);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider
      value={{ language, direction, setLanguage, t, showLanguagePopup, setShowLanguagePopup }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
