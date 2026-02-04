import { useSearchParams, useNavigate } from 'react-router-dom';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CourierCard from '@/components/CourierCard';
import { Button } from '@/components/ui/button';
import { MapPin, SlidersHorizontal, ArrowLeft, Bike, Car, Search, Navigation } from 'lucide-react';
import { useState, useMemo } from 'react';

// Mock courier data with GPS coordinates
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
    lat: 33.5850,
    lng: -7.6100,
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
    lat: 33.5650,
    lng: -7.5700,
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
    lat: 33.5900,
    lng: -7.6200,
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
    lat: 34.0100,
    lng: -6.8500,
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
    lat: 31.6400,
    lng: -7.9900,
  },
];

// Calculate distance between two GPS points (Haversine formula)
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

const SearchResultsContent = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { t, direction } = useLanguage();
  
  const city = searchParams.get('city') || '';
  const userLat = parseFloat(searchParams.get('lat') || '0');
  const userLng = parseFloat(searchParams.get('lng') || '0');
  const isNearbyMode = searchParams.get('mode') === 'nearby';
  
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');
  const [availableOnly, setAvailableOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [maxDistance, setMaxDistance] = useState<number>(50); // km

  // Calculate distances and filter/sort couriers
  const couriersWithDistance = useMemo(() => {
    return allCouriers.map(courier => ({
      ...courier,
      distance: isNearbyMode ? calculateDistance(userLat, userLng, courier.lat, courier.lng) : null
    }));
  }, [userLat, userLng, isNearbyMode]);

  // Filter couriers
  const filteredCouriers = useMemo(() => {
    let result = couriersWithDistance.filter(courier => {
      // City filter (only if not in nearby mode)
      if (!isNearbyMode && city && courier.city !== city) return false;
      
      // Distance filter (only in nearby mode)
      if (isNearbyMode && courier.distance !== null && courier.distance > maxDistance) return false;
      
      // Vehicle filter
      if (vehicleFilter !== 'all' && courier.vehicleType !== vehicleFilter) return false;
      
      // Availability filter
      if (availableOnly && !courier.isAvailable) return false;
      
      // Verified filter
      if (verifiedOnly && !courier.isVerified) return false;
      
      return true;
    });

    // Sort by distance in nearby mode
    if (isNearbyMode) {
      result.sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }

    return result;
  }, [couriersWithDistance, city, isNearbyMode, maxDistance, vehicleFilter, availableOnly, verifiedOnly]);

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
                    {isNearbyMode ? (
                      <Navigation className="w-5 h-5 text-primary" />
                    ) : (
                      <MapPin className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    {isNearbyMode 
                      ? (direction === 'rtl' ? 'الموصلون القريبون منك' : 'Livreurs près de vous')
                      : `${direction === 'rtl' ? 'الموصلون في' : 'Livreurs à'} ${t(`cities.${city}`)}`
                    }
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

              {/* Distance Filter (only in nearby mode) */}
              {isNearbyMode && (
                <>
                  <select
                    value={maxDistance}
                    onChange={(e) => setMaxDistance(Number(e.target.value))}
                    className="px-3 py-1.5 rounded-lg bg-secondary text-sm font-medium border-0 focus:ring-2 focus:ring-primary"
                  >
                    <option value={5}>{direction === 'rtl' ? '5 كم' : '5 km'}</option>
                    <option value={10}>{direction === 'rtl' ? '10 كم' : '10 km'}</option>
                    <option value={25}>{direction === 'rtl' ? '25 كم' : '25 km'}</option>
                    <option value={50}>{direction === 'rtl' ? '50 كم' : '50 km'}</option>
                    <option value={100}>{direction === 'rtl' ? '100 كم' : '100 km'}</option>
                  </select>
                  <div className="w-px h-6 bg-border hidden sm:block" />
                </>
              )}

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
                <div key={courier.id} className="relative">
                  <CourierCard {...courier} />
                  {/* Distance Badge */}
                  {isNearbyMode && courier.distance !== null && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold flex items-center gap-1.5 shadow-md">
                      <Navigation className="w-3 h-3" />
                      {courier.distance < 1 
                        ? `${Math.round(courier.distance * 1000)} m`
                        : `${courier.distance.toFixed(1)} km`
                      }
                    </div>
                  )}
                </div>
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
                {isNearbyMode 
                  ? (direction === 'rtl' 
                      ? 'جرب زيادة نطاق البحث أو تعديل الفلاتر'
                      : 'Essayez d\'augmenter le rayon de recherche ou de modifier vos filtres')
                  : (direction === 'rtl' 
                      ? 'جرب تعديل الفلاتر أو البحث في مدينة أخرى'
                      : 'Essayez de modifier vos filtres ou de rechercher dans une autre ville')
                }
              </p>
              <Button onClick={() => {
                setVehicleFilter('all');
                setAvailableOnly(false);
                setVerifiedOnly(false);
                setMaxDistance(100);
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
