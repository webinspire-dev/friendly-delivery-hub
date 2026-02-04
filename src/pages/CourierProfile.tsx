import { useParams, useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { 
  MapPin, Star, CheckCircle, Bike, Car, ArrowLeft, Phone, 
  MessageCircle, Clock, Calendar, Shield, Award, Navigation,
  Package, TrendingUp, ThumbsUp
} from 'lucide-react';

// Mock courier data
const allCouriers = [
  {
    id: '1',
    name: 'Ahmed Benali',
    city: 'casablanca',
    vehicleType: 'moto' as const,
    rating: 4.8,
    deliveries: 234,
    isAvailable: true,
    isVerified: true,
    phone: '+212 6 12 34 56 78',
    whatsapp: '+212612345678',
    joinedDate: '2023-03-15',
    bio: 'Livreur professionnel avec 3 ans d\'expérience. Je connais très bien Casablanca et ses environs. Ponctuel et fiable.',
    zones: ['Maarif', 'Anfa', 'Ain Diab', 'Gauthier'],
    responseTime: '5 min',
    completionRate: 98,
    lat: 33.5731,
    lng: -7.5898,
  },
  {
    id: '2',
    name: 'Fatima Zahra',
    city: 'rabat',
    vehicleType: 'voiture' as const,
    rating: 4.9,
    deliveries: 567,
    isAvailable: true,
    isVerified: true,
    phone: '+212 6 23 45 67 89',
    whatsapp: '+212623456789',
    joinedDate: '2022-08-10',
    bio: 'Livreuse expérimentée avec véhicule spacieux. Idéal pour les gros colis et les livraisons multiples.',
    zones: ['Agdal', 'Hassan', 'Souissi', 'Hay Riad'],
    responseTime: '3 min',
    completionRate: 99,
    lat: 34.0209,
    lng: -6.8416,
  },
  {
    id: '3',
    name: 'Youssef Alami',
    city: 'marrakech',
    vehicleType: 'velo' as const,
    rating: 4.6,
    deliveries: 123,
    isAvailable: false,
    isVerified: false,
    phone: '+212 6 34 56 78 90',
    whatsapp: '+212634567890',
    joinedDate: '2024-01-20',
    bio: 'Livreur écologique à vélo. Parfait pour les petits colis en médina et centre-ville.',
    zones: ['Médina', 'Guéliz', 'Hivernage'],
    responseTime: '10 min',
    completionRate: 95,
    lat: 31.6295,
    lng: -7.9811,
  },
  {
    id: '4',
    name: 'Karim Idrissi',
    city: 'tanger',
    vehicleType: 'moto' as const,
    rating: 4.7,
    deliveries: 345,
    isAvailable: true,
    isVerified: true,
    phone: '+212 6 45 67 89 01',
    whatsapp: '+212645678901',
    joinedDate: '2023-06-05',
    bio: 'Livreur rapide et efficace. Spécialisé dans les livraisons express à Tanger.',
    zones: ['Centre-ville', 'Malabata', 'Iberia', 'Californie'],
    responseTime: '4 min',
    completionRate: 97,
    lat: 35.7595,
    lng: -5.8340,
  },
  {
    id: '5',
    name: 'Salma Bennani',
    city: 'fes',
    vehicleType: 'voiture' as const,
    rating: 4.5,
    deliveries: 89,
    isAvailable: true,
    isVerified: false,
    phone: '+212 6 56 78 90 12',
    whatsapp: '+212656789012',
    joinedDate: '2024-02-01',
    bio: 'Nouvelle sur la plateforme mais très motivée. Je propose des tarifs compétitifs.',
    zones: ['Ville Nouvelle', 'Route Immouzer', 'Saiss'],
    responseTime: '8 min',
    completionRate: 94,
    lat: 34.0181,
    lng: -5.0078,
  },
  {
    id: '6',
    name: 'Omar Tazi',
    city: 'casablanca',
    vehicleType: 'moto' as const,
    rating: 4.9,
    deliveries: 678,
    isAvailable: true,
    isVerified: true,
    phone: '+212 6 67 89 01 23',
    whatsapp: '+212667890123',
    joinedDate: '2022-01-10',
    bio: 'Top livreur de Casablanca ! Plus de 600 livraisons avec 99% de satisfaction client.',
    zones: ['Toute la ville', 'Mohammedia', 'Bouskoura'],
    responseTime: '2 min',
    completionRate: 99,
    lat: 33.5850,
    lng: -7.6100,
  },
];

const vehicleIcons = {
  moto: Bike,
  velo: Bike,
  voiture: Car,
};

const vehicleLabels = {
  moto: { fr: 'Moto', ar: 'دراجة نارية' },
  velo: { fr: 'Vélo', ar: 'دراجة هوائية' },
  voiture: { fr: 'Voiture', ar: 'سيارة' },
};

const CourierProfileContent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, direction, language } = useLanguage();

  const courier = allCouriers.find(c => c.id === id);

  if (!courier) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            {direction === 'rtl' ? 'الموصل غير موجود' : 'Livreur non trouvé'}
          </h1>
          <Button onClick={() => navigate('/')}>
            {direction === 'rtl' ? 'العودة للرئيسية' : 'Retour à l\'accueil'}
          </Button>
        </div>
      </div>
    );
  }

  const VehicleIcon = vehicleIcons[courier.vehicleType];
  const joinedDate = new Date(courier.joinedDate);
  const memberSince = joinedDate.toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { 
    year: 'numeric', 
    month: 'long' 
  });

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      language === 'ar' 
        ? `مرحباً ${courier.name}، أريد طلب خدمة توصيل.`
        : `Bonjour ${courier.name}, je souhaite demander une livraison.`
    );
    window.open(`https://wa.me/${courier.whatsapp}?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.open(`tel:${courier.phone}`, '_self');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-16">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-secondary/20">
          <div className="container mx-auto px-4 py-8">
            {/* Back Button */}
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className={`w-4 h-4 ${direction === 'rtl' ? 'rotate-180' : ''}`} />
              <span>{direction === 'rtl' ? 'رجوع' : 'Retour'}</span>
            </button>

            {/* Profile Header */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-2xl bg-secondary flex items-center justify-center overflow-hidden shadow-lg">
                  <span className="text-5xl font-bold text-primary">{courier.name.charAt(0)}</span>
                </div>
                {courier.isVerified && (
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md">
                    <CheckCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-foreground">{courier.name}</h1>
                  {courier.isVerified && (
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      {direction === 'rtl' ? 'موثق' : 'Vérifié'}
                    </span>
                  )}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    courier.isAvailable 
                      ? 'bg-green-500/10 text-green-600' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {courier.isAvailable 
                      ? (direction === 'rtl' ? 'متاح الآن' : 'Disponible') 
                      : (direction === 'rtl' ? 'غير متاح' : 'Indisponible')
                    }
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-4">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    {t(`cities.${courier.city}`)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <VehicleIcon className="w-4 h-4" />
                    {vehicleLabels[courier.vehicleType][language === 'ar' ? 'ar' : 'fr']}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    {direction === 'rtl' ? `عضو منذ ${memberSince}` : `Membre depuis ${memberSince}`}
                  </span>
                </div>

                {/* Rating & Stats */}
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-accent/10">
                      <Star className="w-5 h-5 text-accent fill-accent" />
                      <span className="text-lg font-bold text-foreground">{courier.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{courier.deliveries}</span> {direction === 'rtl' ? 'توصيل' : 'livraisons'}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">{courier.completionRate}%</span> {direction === 'rtl' ? 'معدل إتمام' : 'taux de complétion'}
                  </div>
                </div>
              </div>

              {/* Contact Buttons */}
              <div className="flex flex-col gap-3 w-full md:w-auto">
                <Button 
                  size="lg" 
                  className="gap-2"
                  onClick={handleWhatsApp}
                  disabled={!courier.isAvailable}
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </Button>
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="gap-2"
                  onClick={handleCall}
                  disabled={!courier.isAvailable}
                >
                  <Phone className="w-5 h-5" />
                  {direction === 'rtl' ? 'اتصال' : 'Appeler'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Bio */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary" />
                  {direction === 'rtl' ? 'نبذة عني' : 'À propos'}
                </h2>
                <p className="text-muted-foreground leading-relaxed">{courier.bio}</p>
              </div>

              {/* Zones */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Navigation className="w-5 h-5 text-primary" />
                  {direction === 'rtl' ? 'مناطق التوصيل' : 'Zones de livraison'}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {courier.zones.map((zone, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 rounded-xl bg-secondary text-foreground text-sm font-medium"
                    >
                      {zone}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reviews Placeholder */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-primary" />
                  {direction === 'rtl' ? 'التقييمات' : 'Avis clients'}
                </h2>
                <div className="text-center py-8 text-muted-foreground">
                  <Star className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
                  <p>{direction === 'rtl' ? 'التقييمات قريباً...' : 'Avis bientôt disponibles...'}</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Stats Card */}
              <div className="bg-card rounded-2xl border border-border p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  {direction === 'rtl' ? 'الإحصائيات' : 'Statistiques'}
                </h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground">
                        {direction === 'rtl' ? 'التوصيلات' : 'Livraisons'}
                      </span>
                    </div>
                    <span className="font-bold text-foreground">{courier.deliveries}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Star className="w-5 h-5 text-accent" />
                      <span className="text-muted-foreground">
                        {direction === 'rtl' ? 'التقييم' : 'Note'}
                      </span>
                    </div>
                    <span className="font-bold text-foreground">{courier.rating.toFixed(1)}/5</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="w-5 h-5 text-green-500" />
                      <span className="text-muted-foreground">
                        {direction === 'rtl' ? 'معدل الإتمام' : 'Complétion'}
                      </span>
                    </div>
                    <span className="font-bold text-foreground">{courier.completionRate}%</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground">
                        {direction === 'rtl' ? 'وقت الرد' : 'Réponse'}
                      </span>
                    </div>
                    <span className="font-bold text-foreground">{courier.responseTime}</span>
                  </div>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-6 text-primary-foreground">
                <h2 className="text-lg font-semibold mb-4">
                  {direction === 'rtl' ? 'تواصل الآن' : 'Contactez maintenant'}
                </h2>
                <p className="text-primary-foreground/80 text-sm mb-4">
                  {direction === 'rtl' 
                    ? 'احصل على عرض سعر مجاني لتوصيلك'
                    : 'Obtenez un devis gratuit pour votre livraison'
                  }
                </p>
                <Button 
                  variant="secondary" 
                  className="w-full gap-2"
                  onClick={handleWhatsApp}
                  disabled={!courier.isAvailable}
                >
                  <MessageCircle className="w-5 h-5" />
                  {direction === 'rtl' ? 'إرسال رسالة' : 'Envoyer un message'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

const CourierProfile = () => {
  return (
    <LanguageProvider>
      <CourierProfileContent />
    </LanguageProvider>
  );
};

export default CourierProfile;
