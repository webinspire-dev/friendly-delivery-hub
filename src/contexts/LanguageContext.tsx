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
    'hero.subtitle': 'La première plateforme de mise en relation entre clients et livreurs locaux au Maroc',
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
    // Register translations
    'register.title': 'Créer votre compte livreur',
    'register.subtitle': 'Rejoignez notre réseau et commencez à livrer',
    'register.fullName': 'Nom complet',
    'register.fullNamePlaceholder': 'Entrez votre nom complet',
    'register.email': 'Email',
    'register.emailPlaceholder': 'votre@email.com',
    'register.phone': 'Numéro de téléphone',
    'register.phonePlaceholder': '+212 6XX XXX XXX',
    'register.password': 'Mot de passe',
    'register.passwordPlaceholder': 'Minimum 6 caractères',
    'register.confirmPassword': 'Confirmer le mot de passe',
    'register.confirmPasswordPlaceholder': 'Répétez votre mot de passe',
    'register.submit': 'Créer mon compte',
    'register.loading': 'Création en cours...',
    'register.hasAccount': 'Déjà un compte ?',
    'register.login': 'Se connecter',
    'register.success.title': 'Compte créé !',
    'register.success.message': 'Vérifiez votre email pour activer votre compte.',
    'register.error.title': 'Erreur',
    'register.error.generic': 'Une erreur est survenue. Veuillez réessayer.',
    'register.error.nameTooShort': 'Le nom doit contenir au moins 2 caractères',
    'register.error.invalidEmail': 'Email invalide',
    'register.error.invalidPhone': 'Numéro de téléphone invalide',
    'register.error.passwordTooShort': 'Le mot de passe doit contenir au moins 6 caractères',
    'register.error.passwordMismatch': 'Les mots de passe ne correspondent pas',
    'register.error.emailExists': 'Cet email est déjà utilisé',
    'register.error.vehicleRequired': 'Veuillez sélectionner un type de véhicule',
    'register.vehicleType': 'Type de véhicule',
    'register.selectVehicle': 'Sélectionner un véhicule',
    // Login translations
    'login.title': 'Connexion livreur',
    'login.subtitle': 'Accédez à votre espace livreur',
    'login.email': 'Email',
    'login.emailPlaceholder': 'votre@email.com',
    'login.password': 'Mot de passe',
    'login.passwordPlaceholder': 'Votre mot de passe',
    'login.submit': 'Se connecter',
    'login.loading': 'Connexion...',
    'login.noAccount': 'Pas encore de compte ?',
    'login.register': 'S\'inscrire',
    'login.success.title': 'Bienvenue !',
    'login.success.message': 'Connexion réussie.',
    'login.error.title': 'Erreur de connexion',
    'login.error.generic': 'Une erreur est survenue. Veuillez réessayer.',
    'login.error.invalidEmail': 'Email invalide',
    'login.error.passwordRequired': 'Mot de passe requis',
    'login.error.invalidCredentials': 'Email ou mot de passe incorrect',
    'login.error.emailNotConfirmed': 'Veuillez confirmer votre email avant de vous connecter',
    // Dashboard translations
    'dashboard.welcome': 'Bienvenue',
    'dashboard.subtitle': 'Gérez votre profil et votre disponibilité',
    'dashboard.logout': 'Déconnexion',
    'dashboard.deliveries': 'Livraisons',
    'dashboard.rating': 'Note',
    'dashboard.available': 'Disponible',
    'dashboard.unavailable': 'Indisponible',
    'dashboard.status': 'Statut',
    'dashboard.verified': 'Vérifié',
    'dashboard.notVerified': 'Non vérifié',
    'dashboard.account': 'Compte',
    'dashboard.availability': 'Disponibilité',
    'dashboard.availableForDelivery': 'Disponible pour les livraisons',
    'dashboard.availabilityDescription': 'Activez pour apparaître dans les recherches',
    'dashboard.visibleToClients': 'Vous êtes visible par les clients',
    'dashboard.hiddenFromClients': 'Vous êtes masqué des recherches',
    'dashboard.availableNow': 'Vous êtes disponible',
    'dashboard.unavailableNow': 'Vous êtes indisponible',
    'dashboard.availableMessage': 'Les clients peuvent maintenant vous trouver',
    'dashboard.unavailableMessage': 'Vous n\'apparaissez plus dans les recherches',
    'dashboard.profile': 'Mon profil',
    'dashboard.fullName': 'Nom complet',
    'dashboard.phone': 'Téléphone',
    'dashboard.city': 'Ville',
    'dashboard.vehicleType': 'Type de véhicule',
    'dashboard.bio': 'Bio',
    'dashboard.bioPlaceholder': 'Décrivez-vous en quelques mots...',
    'dashboard.saveProfile': 'Enregistrer',
    'dashboard.saving': 'Enregistrement...',
    'dashboard.saved': 'Enregistré',
    'dashboard.profileUpdated': 'Votre profil a été mis à jour',
    'dashboard.error': 'Erreur',
    'dashboard.updateError': 'Impossible de mettre à jour',
    'dashboard.gps': 'Position GPS',
    'dashboard.gpsDescription': 'Partagez votre position pour apparaître dans les recherches à proximité',
    'dashboard.enableGps': 'Activer le GPS',
    'dashboard.gpsActive': 'Position activée',
    'dashboard.gpsNotActive': 'Position non configurée',
    'dashboard.locationSaved': 'Position enregistrée',
    'dashboard.locationSavedMessage': 'Vous apparaîtrez dans les recherches à proximité',
    'dashboard.gpsError': 'Impossible d\'obtenir votre position',
    'dashboard.gpsNotSupported': 'La géolocalisation n\'est pas supportée',
    'dashboard.gettingLocation': 'Localisation...',
  },
  ar: {
    'hero.title': 'ابحث عن موصل بالقرب منك',
    'hero.subtitle': 'أول منصة في المغرب للربط بين العملاء وعمال التوصيل المحليين',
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
    // Register translations
    'register.title': 'إنشاء حساب موصل',
    'register.subtitle': 'انضم إلى شبكتنا وابدأ التوصيل',
    'register.fullName': 'الاسم الكامل',
    'register.fullNamePlaceholder': 'أدخل اسمك الكامل',
    'register.email': 'البريد الإلكتروني',
    'register.emailPlaceholder': 'your@email.com',
    'register.phone': 'رقم الهاتف',
    'register.phonePlaceholder': '+212 6XX XXX XXX',
    'register.password': 'كلمة المرور',
    'register.passwordPlaceholder': '6 أحرف على الأقل',
    'register.confirmPassword': 'تأكيد كلمة المرور',
    'register.confirmPasswordPlaceholder': 'أعد إدخال كلمة المرور',
    'register.submit': 'إنشاء حسابي',
    'register.loading': 'جاري الإنشاء...',
    'register.hasAccount': 'لديك حساب بالفعل؟',
    'register.login': 'تسجيل الدخول',
    'register.success.title': 'تم إنشاء الحساب!',
    'register.success.message': 'تحقق من بريدك الإلكتروني لتفعيل حسابك.',
    'register.error.title': 'خطأ',
    'register.error.generic': 'حدث خطأ. يرجى المحاولة مرة أخرى.',
    'register.error.nameTooShort': 'يجب أن يحتوي الاسم على حرفين على الأقل',
    'register.error.invalidEmail': 'بريد إلكتروني غير صالح',
    'register.error.invalidPhone': 'رقم هاتف غير صالح',
    'register.error.passwordTooShort': 'يجب أن تحتوي كلمة المرور على 6 أحرف على الأقل',
    'register.error.passwordMismatch': 'كلمات المرور غير متطابقة',
    'register.error.emailExists': 'هذا البريد الإلكتروني مستخدم بالفعل',
    'register.error.vehicleRequired': 'يرجى اختيار نوع المركبة',
    'register.vehicleType': 'نوع المركبة',
    'register.selectVehicle': 'اختر مركبة',
    // Login translations
    'login.title': 'تسجيل دخول الموصل',
    'login.subtitle': 'الوصول إلى مساحة الموصل الخاصة بك',
    'login.email': 'البريد الإلكتروني',
    'login.emailPlaceholder': 'your@email.com',
    'login.password': 'كلمة المرور',
    'login.passwordPlaceholder': 'كلمة المرور الخاصة بك',
    'login.submit': 'تسجيل الدخول',
    'login.loading': 'جاري الاتصال...',
    'login.noAccount': 'ليس لديك حساب؟',
    'login.register': 'سجل الآن',
    'login.success.title': 'مرحباً!',
    'login.success.message': 'تم تسجيل الدخول بنجاح.',
    'login.error.title': 'خطأ في تسجيل الدخول',
    'login.error.generic': 'حدث خطأ. يرجى المحاولة مرة أخرى.',
    'login.error.invalidEmail': 'بريد إلكتروني غير صالح',
    'login.error.passwordRequired': 'كلمة المرور مطلوبة',
    'login.error.invalidCredentials': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    'login.error.emailNotConfirmed': 'يرجى تأكيد بريدك الإلكتروني قبل تسجيل الدخول',
    // Dashboard translations
    'dashboard.welcome': 'مرحباً',
    'dashboard.subtitle': 'إدارة ملفك الشخصي وتوفرك',
    'dashboard.logout': 'تسجيل الخروج',
    'dashboard.deliveries': 'التوصيلات',
    'dashboard.rating': 'التقييم',
    'dashboard.available': 'متاح',
    'dashboard.unavailable': 'غير متاح',
    'dashboard.status': 'الحالة',
    'dashboard.verified': 'موثق',
    'dashboard.notVerified': 'غير موثق',
    'dashboard.account': 'الحساب',
    'dashboard.availability': 'التوفر',
    'dashboard.availableForDelivery': 'متاح للتوصيل',
    'dashboard.availabilityDescription': 'فعّل للظهور في نتائج البحث',
    'dashboard.visibleToClients': 'أنت مرئي للعملاء',
    'dashboard.hiddenFromClients': 'أنت مخفي من نتائج البحث',
    'dashboard.availableNow': 'أنت متاح الآن',
    'dashboard.unavailableNow': 'أنت غير متاح الآن',
    'dashboard.availableMessage': 'يمكن للعملاء العثور عليك الآن',
    'dashboard.unavailableMessage': 'لن تظهر في نتائج البحث',
    'dashboard.profile': 'ملفي الشخصي',
    'dashboard.fullName': 'الاسم الكامل',
    'dashboard.phone': 'الهاتف',
    'dashboard.city': 'المدينة',
    'dashboard.vehicleType': 'نوع المركبة',
    'dashboard.bio': 'نبذة',
    'dashboard.bioPlaceholder': 'صف نفسك في بضع كلمات...',
    'dashboard.saveProfile': 'حفظ',
    'dashboard.saving': 'جاري الحفظ...',
    'dashboard.saved': 'تم الحفظ',
    'dashboard.profileUpdated': 'تم تحديث ملفك الشخصي',
    'dashboard.error': 'خطأ',
    'dashboard.updateError': 'تعذر التحديث',
    'dashboard.gps': 'موقع GPS',
    'dashboard.gpsDescription': 'شارك موقعك للظهور في نتائج البحث القريبة',
    'dashboard.enableGps': 'تفعيل GPS',
    'dashboard.gpsActive': 'الموقع مفعل',
    'dashboard.gpsNotActive': 'الموقع غير محدد',
    'dashboard.locationSaved': 'تم حفظ الموقع',
    'dashboard.locationSavedMessage': 'ستظهر في نتائج البحث القريبة',
    'dashboard.gpsError': 'تعذر الحصول على موقعك',
    'dashboard.gpsNotSupported': 'تحديد الموقع غير مدعوم',
    'dashboard.gettingLocation': 'جاري التحديد...',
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
