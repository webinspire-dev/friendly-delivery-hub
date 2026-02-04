import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import {
  Loader2, Shield, Users, Eye, MessageCircle, Phone,
  LogOut, Ban, CheckCircle, MapPin, TrendingUp
} from 'lucide-react';

interface CourierStat {
  courier_id: string;
  full_name: string;
  city: string | null;
  is_available: boolean | null;
  is_blocked: boolean | null;
  is_verified: boolean | null;
  created_at: string;
  profile_views: number;
  whatsapp_clicks: number;
  call_clicks: number;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin, isLoading: authLoading, signOut } = useAdminAuth();

  const [couriers, setCouriers] = useState<CourierStat[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [totalStats, setTotalStats] = useState({
    totalCouriers: 0,
    totalViews: 0,
    totalWhatsapp: 0,
    totalCalls: 0,
  });

  useEffect(() => {
    if (!authLoading) {
      if (!user || !isAdmin) {
        navigate('/admin/login');
        return;
      }
      fetchCouriers();
    }
  }, [authLoading, user, isAdmin, navigate]);

  const fetchCouriers = async () => {
    setIsLoading(true);
    try {
      // Fetch courier profiles with analytics
      const { data: profiles, error: profilesError } = await supabase
        .from('courier_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (profilesError) throw profilesError;

      // Fetch analytics
      const { data: analytics, error: analyticsError } = await supabase
        .from('courier_analytics')
        .select('courier_id, event_type');

      if (analyticsError) throw analyticsError;

      // Aggregate analytics per courier
      const analyticsMap: Record<string, { views: number; whatsapp: number; calls: number }> = {};
      
      analytics?.forEach((event) => {
        if (!analyticsMap[event.courier_id]) {
          analyticsMap[event.courier_id] = { views: 0, whatsapp: 0, calls: 0 };
        }
        if (event.event_type === 'profile_view') analyticsMap[event.courier_id].views++;
        if (event.event_type === 'whatsapp_click') analyticsMap[event.courier_id].whatsapp++;
        if (event.event_type === 'call_click') analyticsMap[event.courier_id].calls++;
      });

      const couriersWithStats: CourierStat[] = (profiles || []).map((p) => ({
        courier_id: p.id,
        full_name: p.full_name,
        city: p.city,
        is_available: p.is_available,
        is_blocked: p.is_blocked,
        is_verified: p.is_verified,
        created_at: p.created_at,
        profile_views: analyticsMap[p.id]?.views || 0,
        whatsapp_clicks: analyticsMap[p.id]?.whatsapp || 0,
        call_clicks: analyticsMap[p.id]?.calls || 0,
      }));

      setCouriers(couriersWithStats);

      // Calculate totals
      const totals = couriersWithStats.reduce(
        (acc, c) => ({
          totalCouriers: acc.totalCouriers + 1,
          totalViews: acc.totalViews + c.profile_views,
          totalWhatsapp: acc.totalWhatsapp + c.whatsapp_clicks,
          totalCalls: acc.totalCalls + c.call_clicks,
        }),
        { totalCouriers: 0, totalViews: 0, totalWhatsapp: 0, totalCalls: 0 }
      );
      setTotalStats(totals);
    } catch (error) {
      console.error('Error fetching couriers:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les données",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleBlocked = async (courierId: string, currentBlocked: boolean | null) => {
    try {
      const { error } = await supabase
        .from('courier_profiles')
        .update({ is_blocked: !currentBlocked })
        .eq('id', courierId);

      if (error) throw error;

      setCouriers((prev) =>
        prev.map((c) =>
          c.courier_id === courierId ? { ...c, is_blocked: !currentBlocked } : c
        )
      );

      toast({
        title: currentBlocked ? "Livreur débloqué" : "Livreur bloqué",
        description: currentBlocked
          ? "Le livreur peut maintenant recevoir des demandes"
          : "Le livreur ne peut plus recevoir de demandes",
      });
    } catch (error) {
      console.error('Error updating courier:', error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut",
        variant: "destructive",
      });
    }
  };

  const handleToggleVerified = async (courierId: string, currentVerified: boolean | null) => {
    try {
      const { error } = await supabase
        .from('courier_profiles')
        .update({ is_verified: !currentVerified })
        .eq('id', courierId);

      if (error) throw error;

      setCouriers((prev) =>
        prev.map((c) =>
          c.courier_id === courierId ? { ...c, is_verified: !currentVerified } : c
        )
      );

      toast({
        title: currentVerified ? "Vérification retirée" : "Livreur vérifié",
      });
    } catch (error) {
      console.error('Error updating courier:', error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour le statut",
        variant: "destructive",
      });
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate('/admin/login');
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-foreground">Administration</h1>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Déconnexion
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Livreurs</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{totalStats.totalCouriers}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Eye className="w-5 h-5 text-blue-500" />
              <span className="text-sm text-muted-foreground">Vues profil</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{totalStats.totalViews}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-2">
              <MessageCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm text-muted-foreground">WhatsApp</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{totalStats.totalWhatsapp}</p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center gap-3 mb-2">
              <Phone className="w-5 h-5 text-orange-500" />
              <span className="text-sm text-muted-foreground">Appels</span>
            </div>
            <p className="text-3xl font-bold text-foreground">{totalStats.totalCalls}</p>
          </div>
        </div>

        {/* Couriers Table */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Gestion des livreurs
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary/50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Livreur</th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-muted-foreground">Ville</th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-muted-foreground">
                    <Eye className="w-4 h-4 inline mr-1" /> Vues
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-muted-foreground">
                    <MessageCircle className="w-4 h-4 inline mr-1" /> WhatsApp
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-muted-foreground">
                    <Phone className="w-4 h-4 inline mr-1" /> Appels
                  </th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-muted-foreground">Vérifié</th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-muted-foreground">Bloqué</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {couriers.map((courier) => (
                  <tr key={courier.courier_id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="font-semibold text-primary">
                            {courier.full_name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{courier.full_name}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(courier.created_at).toLocaleDateString('fr-FR')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {courier.city || '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 text-sm font-medium">
                        {courier.profile_views}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-green-500/10 text-green-600 text-sm font-medium">
                        {courier.whatsapp_clicks}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-600 text-sm font-medium">
                        {courier.call_clicks}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Switch
                        checked={courier.is_verified ?? false}
                        onCheckedChange={() => handleToggleVerified(courier.courier_id, courier.is_verified)}
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Switch
                        checked={courier.is_blocked ?? false}
                        onCheckedChange={() => handleToggleBlocked(courier.courier_id, courier.is_blocked)}
                        className="data-[state=checked]:bg-destructive"
                      />
                    </td>
                  </tr>
                ))}
                {couriers.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                      Aucun livreur enregistré
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
