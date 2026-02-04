import { useLanguage } from '@/contexts/LanguageContext';
import CourierCard from './CourierCard';

const mockCouriers = [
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
];

const CouriersSection = () => {
  const { t } = useLanguage();

  return (
    <section id="couriers" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            {t('couriers.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('couriers.subtitle')}
          </p>
        </div>

        {/* Courier Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockCouriers.map((courier) => (
            <CourierCard key={courier.id} {...courier} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CouriersSection;
