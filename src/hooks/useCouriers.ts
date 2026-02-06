import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface Courier {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  city: string | null;
  vehicle_type: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_available: boolean;
  is_verified: boolean;
  total_deliveries: number;
  rating: number;
  latitude: number | null;
  longitude: number | null;
}

interface UseCouriersOptions {
  city?: string;
  vehicleType?: string;
  availableOnly?: boolean;
  verifiedOnly?: boolean;
  userLat?: number;
  userLng?: number;
  maxDistance?: number;
  limit?: number;
  isAdmin?: boolean; // Si true, affiche tous les livreurs (y compris bloqués)
}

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

export interface CourierWithDistance extends Courier {
  distance: number | null;
}

export function useCouriers(options: UseCouriersOptions = {}) {
  const [couriers, setCouriers] = useState<CourierWithDistance[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    console.log('useCouriers effect triggered, isAdmin:', options.isAdmin);
    fetchCouriers();
  }, [options.city, options.vehicleType, options.availableOnly, options.verifiedOnly, options.userLat, options.userLng, options.maxDistance, options.isAdmin]);

  const fetchCouriers = async () => {
    setIsLoading(true);
    setError(null);

    try {
      console.log('Fetching couriers with isAdmin:', options.isAdmin);
      
      let query = supabase
        .from('courier_profiles')
        .select('*');
      
      // Si l'utilisateur n'est pas admin, exclure les livreurs bloqués
      if (!options.isAdmin) {
        console.log('Not admin, filtering blocked couriers');
        query = query.eq('is_blocked', false);
      } else {
        console.log('Admin mode: showing ALL couriers including blocked');
      }

      // Apply filters
      if (options.city) {
        query = query.eq('city', options.city);
      }

      if (options.vehicleType && options.vehicleType !== 'all') {
        query = query.eq('vehicle_type', options.vehicleType);
      }

      // In proximity mode, only show available couriers by default (sauf pour admin)
      // In city mode, respect the availableOnly filter
      if (!options.isAdmin) {
        if (options.userLat && options.userLng) {
          // Proximity mode: only show available couriers
          query = query.eq('is_available', true);
        } else if (options.availableOnly) {
          query = query.eq('is_available', true);
        }
      }

      if (options.verifiedOnly) {
        query = query.eq('is_verified', true);
      }

      if (options.limit) {
        query = query.limit(options.limit);
      }

      const { data, error: fetchError } = await query;

      if (fetchError) {
        throw fetchError;
      }

      // Calculate distances and filter by max distance if in nearby mode
      let couriersWithDistance: CourierWithDistance[] = (data || []).map(courier => {
        let distance: number | null = null;
        
        if (options.userLat && options.userLng && courier.latitude && courier.longitude) {
          distance = calculateDistance(
            options.userLat, 
            options.userLng, 
            Number(courier.latitude), 
            Number(courier.longitude)
          );
        }

        return {
          ...courier,
          is_available: courier.is_available ?? false,
          is_verified: courier.is_verified ?? false,
          total_deliveries: courier.total_deliveries ?? 0,
          rating: courier.rating ?? 5.0,
          distance
        };
      });

      // Filter by max distance if specified
      if (options.userLat && options.userLng && options.maxDistance) {
        couriersWithDistance = couriersWithDistance.filter(
          c => c.distance !== null && c.distance <= options.maxDistance!
        );
      }

      // Sort by distance if in nearby mode
      if (options.userLat && options.userLng) {
        couriersWithDistance.sort((a, b) => {
          if (a.distance === null) return 1;
          if (b.distance === null) return -1;
          return a.distance - b.distance;
        });
      }

      setCouriers(couriersWithDistance);
    } catch (err) {
      console.error('Error fetching couriers:', err);
      setError('Failed to fetch couriers');
    } finally {
      setIsLoading(false);
    }
  };

  const refetch = () => {
    fetchCouriers();
  };

  return { couriers, isLoading, error, refetch };
}
