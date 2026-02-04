import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Ban, 
  Plus, 
  Trash2, 
  Loader2, 
  AlertTriangle,
  Phone,
  Users
} from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { z } from 'zod';

interface BlacklistEntry {
  id: string;
  phone_number: string;
  reason: string | null;
  created_at: string;
}

interface BlacklistStat {
  phone_number: string;
  report_count: number;
  reasons: string[] | null;
}

interface BlacklistManagerProps {
  courierId: string;
}

const phoneSchema = z.string()
  .trim()
  .min(10, "Le numéro doit contenir au moins 10 chiffres")
  .max(15, "Le numéro ne peut pas dépasser 15 caractères")
  .regex(/^[0-9+]+$/, "Format invalide (chiffres et + uniquement)");

const BlacklistManager = ({ courierId }: BlacklistManagerProps) => {
  const { t } = useLanguage();
  const { toast } = useToast();
  
  const [blacklist, setBlacklist] = useState<BlacklistEntry[]>([]);
  const [stats, setStats] = useState<Map<string, BlacklistStat>>(new Map());
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [reason, setReason] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);

  useEffect(() => {
    fetchBlacklist();
  }, [courierId]);

  const fetchBlacklist = async () => {
    try {
      // Fetch courier's blacklist
      const { data: blacklistData, error: blacklistError } = await supabase
        .from('courier_blacklist')
        .select('*')
        .eq('courier_id', courierId)
        .order('created_at', { ascending: false });

      if (blacklistError) throw blacklistError;

      setBlacklist(blacklistData || []);

      // Fetch global stats for these phone numbers
      if (blacklistData && blacklistData.length > 0) {
        const phoneNumbers = blacklistData.map(b => b.phone_number);
        const { data: statsData, error: statsError } = await supabase
          .from('blacklist_stats')
          .select('*')
          .in('phone_number', phoneNumbers);

        if (!statsError && statsData) {
          const statsMap = new Map<string, BlacklistStat>();
          statsData.forEach(stat => {
            statsMap.set(stat.phone_number, stat as BlacklistStat);
          });
          setStats(statsMap);
        }
      }
    } catch (error) {
      console.error('Error fetching blacklist:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger la liste noire",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToBlacklist = async (e: React.FormEvent) => {
    e.preventDefault();
    setPhoneError(null);

    // Validate phone number
    const validation = phoneSchema.safeParse(phoneNumber);
    if (!validation.success) {
      setPhoneError(validation.error.errors[0].message);
      return;
    }

    setIsAdding(true);

    try {
      const { error } = await supabase
        .from('courier_blacklist')
        .insert({
          courier_id: courierId,
          phone_number: phoneNumber.trim(),
          reason: reason.trim() || null,
        });

      if (error) {
        if (error.code === '23505') {
          toast({
            title: "Numéro déjà bloqué",
            description: "Ce numéro est déjà dans votre liste noire",
            variant: "destructive",
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "Numéro ajouté",
          description: "Le numéro a été ajouté à votre liste noire",
        });
        setPhoneNumber('');
        setReason('');
        fetchBlacklist();
      }
    } catch (error) {
      console.error('Error adding to blacklist:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le numéro",
        variant: "destructive",
      });
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemoveFromBlacklist = async (id: string) => {
    setDeletingId(id);

    try {
      const { error } = await supabase
        .from('courier_blacklist')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Numéro retiré",
        description: "Le numéro a été retiré de votre liste noire",
      });
      fetchBlacklist();
    } catch (error) {
      console.error('Error removing from blacklist:', error);
      toast({
        title: "Erreur",
        description: "Impossible de retirer le numéro",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Ban className="w-5 h-5 text-destructive" />
          Liste Noire des Clients
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Add Form */}
        <form onSubmit={handleAddToBlacklist} className="space-y-4 p-4 rounded-xl bg-secondary/50">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone_number">Numéro de téléphone</Label>
              <Input
                id="phone_number"
                value={phoneNumber}
                onChange={(e) => {
                  setPhoneNumber(e.target.value);
                  setPhoneError(null);
                }}
                placeholder="0612345678"
                className={phoneError ? 'border-destructive' : ''}
              />
              {phoneError && (
                <p className="text-xs text-destructive">{phoneError}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="reason">Raison (optionnel)</Label>
              <Input
                id="reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Ex: Ne répond pas, commande annulée..."
                maxLength={100}
              />
            </div>
          </div>
          <Button type="submit" disabled={isAdding || !phoneNumber.trim()}>
            {isAdding ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Ajout...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Ajouter à la liste noire
              </>
            )}
          </Button>
        </form>

        {/* Blacklist */}
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-primary" />
          </div>
        ) : blacklist.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Ban className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>Aucun numéro dans votre liste noire</p>
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              {blacklist.length} numéro(s) bloqué(s)
            </p>
            
            {blacklist.map((entry) => {
              const stat = stats.get(entry.phone_number);
              const globalReports = stat?.report_count || 1;
              
              return (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{entry.phone_number}</p>
                      {entry.reason && (
                        <p className="text-sm text-muted-foreground">{entry.reason}</p>
                      )}
                      <p className="text-xs text-muted-foreground mt-1">
                        Ajouté le {formatDate(entry.created_at)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {globalReports > 1 && (
                      <Badge variant="destructive" className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        <AlertTriangle className="w-3 h-3" />
                        {globalReports} signalements
                      </Badge>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveFromBlacklist(entry.id)}
                      disabled={deletingId === entry.id}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      {deletingId === entry.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BlacklistManager;
