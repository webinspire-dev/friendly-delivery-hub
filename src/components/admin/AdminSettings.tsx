import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { Settings, Bell, Shield, Globe, Save } from 'lucide-react';

const AdminSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    siteName: 'Livreur',
    allowRegistrations: true,
    requireEmailVerification: true,
    autoVerifyCouriers: false,
    maintenanceMode: false,
  });

  const handleSave = () => {
    // In a real app, this would save to the database
    toast({
      title: "Paramètres sauvegardés",
      description: "Les modifications ont été enregistrées avec succès.",
    });
  };

  return (
    <div className="space-y-6">
      {/* General Settings */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary" />
          Paramètres Généraux
        </h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="siteName">Nom du site</Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => setSettings(s => ({ ...s, siteName: e.target.value }))}
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium text-foreground">Mode maintenance</p>
              <p className="text-sm text-muted-foreground">
                Désactive l'accès public au site
              </p>
            </div>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => setSettings(s => ({ ...s, maintenanceMode: checked }))}
            />
          </div>
        </div>
      </div>

      {/* Registration Settings */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          Inscriptions & Vérification
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium text-foreground">Autoriser les inscriptions</p>
              <p className="text-sm text-muted-foreground">
                Permet aux nouveaux livreurs de s'inscrire
              </p>
            </div>
            <Switch
              checked={settings.allowRegistrations}
              onCheckedChange={(checked) => setSettings(s => ({ ...s, allowRegistrations: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium text-foreground">Vérification email obligatoire</p>
              <p className="text-sm text-muted-foreground">
                Les livreurs doivent confirmer leur email
              </p>
            </div>
            <Switch
              checked={settings.requireEmailVerification}
              onCheckedChange={(checked) => setSettings(s => ({ ...s, requireEmailVerification: checked }))}
            />
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50">
            <div>
              <p className="font-medium text-foreground">Auto-vérification des livreurs</p>
              <p className="text-sm text-muted-foreground">
                Marquer automatiquement les nouveaux livreurs comme vérifiés
              </p>
            </div>
            <Switch
              checked={settings.autoVerifyCouriers}
              onCheckedChange={(checked) => setSettings(s => ({ ...s, autoVerifyCouriers: checked }))}
            />
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          Notifications
        </h3>
        
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-secondary/50 text-center text-muted-foreground">
            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>Les notifications par email seront disponibles prochainement</p>
          </div>
        </div>
      </div>

      {/* Cities */}
      <div className="bg-card rounded-2xl border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary" />
          Villes Disponibles
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {['casablanca', 'rabat', 'marrakech', 'fes', 'tanger', 'agadir', 'meknes', 'oujda'].map((city) => (
            <span
              key={city}
              className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm font-medium capitalize"
            >
              {city}
            </span>
          ))}
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          Les villes sont configurées dans le système. Contactez le support pour ajouter de nouvelles villes.
        </p>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} className="gap-2">
          <Save className="w-4 h-4" />
          Sauvegarder les modifications
        </Button>
      </div>
    </div>
  );
};

export default AdminSettings;
