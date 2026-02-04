import { useSearchParams, useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CourierCard from '@/components/CourierCard';
import { Button } from '@/components/ui/button';
import { MapPin, Filter, SlidersHorizontal, ArrowLeft, Bike, Car, Search } from 'lucide-react';
import { useState } from 'react';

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
  },
  {
    id: '7',
    name: 'Laila Mansouri',
    city: 'casablanca',
    vehicleType: 'voiture' as const,
    rating: 4.7,
    deliveries: 412,
    isAvailable: true,
    isVerified: true,
  },
  {
    id: '8',
    name: 'Hassan Radi',
    city: 'casablanca',
    vehicleType: 'velo' as const,
    rating: 4.4,
    deliveries: 156,
    isAvailable: true,
    isVerified: false,
  },
  {
    id: '9',
    name: 'Nadia Benhaddou',
    city: 'rabat',
    vehicleType: 'moto' as const,
    rating: 4.8,
    deliveries: 298,
    isAvailable: true,
    isVerified: true,
  },
  {
    id: '10',
    name: 'Rachid El Amrani',
    city: 'marrakech',
    vehicleType: 'voiture' as const,
    rating: 4.6,
    deliveries: 201,
    isAvailable: true,
    isVerified: true,
  },
];

const SearchResultsContent = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t, direction } = useLanguage();
  const city = searchParams.get('city') || '';
  
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  // Filter couriers by city and other filters
  const filteredCouriers = allCouriers.filter(courier => {
    if (city && courier.city !== city) return false;
    if (vehicleFilter !== 'all' && courier.vehicleType !== vehicleFilter) return false;
    if (availableOnly && !courier.isAvailable) return false;
    if (verifiedOnly && !courier.isVerified) return false;
    return true;
  });

  const availableCouriers = filteredCouriers.filter(c => c.isAvailable);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-16">
        {/* Search Header */}
        <div className="bg-gradient-to-br from-primary/5 via-background to-secondary/20 border-b border-border">
          <div className="container mx-auto px-4 py-8">
            {/* Back Button */}
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
            >
              <ArrowLeft className={`w-4 h-4 ${direction === 'rtl' ? 'rotate-180' : ''}`} />
              <span>{direction === 'rtl' ? 'العودة للرئيسية' : 'Retour à l\'accueil'}</span>
            </button>

            {/* Title */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    {direction === 'rtl' ? 'الموصلون في' : 'Livreurs à'} {t(`cities.${city}`)}
                  </h1>
                </div>
                <p className="text-muted-foreground">
                  {availableCouriers.length} {direction === 'rtl' ? 'موصل متاح' : 'livreurs disponibles'} • {filteredCouriers.length} {direction === 'rtl' ? 'إجمالي' : 'au total'}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-4">
                <div className="px-4 py-2 rounded-xl bg-green-500/10 text-green-600 text-sm font-medium">
                  {availableCouriers.length} {direction === 'rtl' ? 'متاحون الآن' : 'disponibles maintenant'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="border-b border-border bg-card/50 sticky top-16 z-40 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <SlidersHorizontal className="w-4 h-4" />
                <span>{direction === 'rtl' ? 'فلترة:' : 'Filtrer:'}</span>
              </div>

              {/* Vehicle Type Filter */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setVehicleFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    vehicleFilter === 'all' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80 text-foreground'
                  }`}
                >
                  {direction === 'rtl' ? 'الكل' : 'Tous'}
                </button>
                <button
                  onClick={() => setVehicleFilter('moto')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    vehicleFilter === 'moto' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80 text-foreground'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  {t('vehicle.moto')}
                </button>
                <button
                  onClick={() => setVehicleFilter('voiture')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    vehicleFilter === 'voiture' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80 text-foreground'
                  }`}
                >
                  <Car className="w-3.5 h-3.5" />
                  {t('vehicle.voiture')}
                </button>
                <button
                  onClick={() => setVehicleFilter('velo')}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                    vehicleFilter === 'velo' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary hover:bg-secondary/80 text-foreground'
                  }`}
                >
                  <Bike className="w-3.5 h-3.5" />
                  {t('vehicle.velo')}
                </button>
              </div>

              <div className="w-px h-6 bg-border hidden sm:block" />

              {/* Toggle Filters */}
              <button
                onClick={() => setAvailableOnly(!availableOnly)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  availableOnly 
                    ? 'bg-green-500/10 text-green-600 border border-green-500/30' 
                    : 'bg-secondary hover:bg-secondary/80 text-foreground'
                }`}
              >
                {direction === 'rtl' ? 'متاحون فقط' : 'Disponibles uniquement'}
              </button>
              <button
                onClick={() => setVerifiedOnly(!verifiedOnly)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  verifiedOnly 
                    ? 'bg-primary/10 text-primary border border-primary/30' 
                    : 'bg-secondary hover:bg-secondary/80 text-foreground'
                }`}
              >
                {direction === 'rtl' ? 'موثقون فقط' : 'Vérifiés uniquement'}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="container mx-auto px-4 py-8">
          {filteredCouriers.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCouriers.map((courier) => (
                <CourierCard key={courier.id} {...courier} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {direction === 'rtl' ? 'لم يتم العثور على موصلين' : 'Aucun livreur trouvé'}
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                {direction === 'rtl' 
                  ? 'جرب تعديل الفلاتر أو البحث في مدينة أخرى'
                  : 'Essayez de modifier vos filtres ou de rechercher dans une autre ville'}
              </p>
              <Button onClick={() => {
                setVehicleFilter('all');
                setAvailableOnly(false);
                setVerifiedOnly(false);
              }}>
                {direction === 'rtl' ? 'إعادة تعيين الفلاتر' : 'Réinitialiser les filtres'}
              </Button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

const SearchResults = () => {
  return (
    <LanguageProvider>
      <SearchResultsContent />
    </LanguageProvider>
  );
};

export default SearchResults;
