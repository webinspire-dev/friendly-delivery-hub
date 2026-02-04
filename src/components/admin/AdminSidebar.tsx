import { useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, BarChart3, Settings, 
  LogOut, Shield, Home
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  onLogout: () => void;
  userEmail?: string;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Tableau de bord', path: '/admin/dashboard', tab: 'dashboard' },
  { icon: Users, label: 'Livreurs', path: '/admin/dashboard', tab: 'couriers' },
  { icon: BarChart3, label: 'Statistiques', path: '/admin/dashboard', tab: 'analytics' },
  { icon: Settings, label: 'Paramètres', path: '/admin/dashboard', tab: 'settings' },
];

interface AdminSidebarComponentProps extends AdminSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AdminSidebar = ({ onLogout, userEmail, activeTab, onTabChange }: AdminSidebarComponentProps) => {
  const navigate = useNavigate();

  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-bold text-foreground">Admin</h1>
            <p className="text-xs text-muted-foreground truncate max-w-[140px]">{userEmail}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
              activeTab === item.tab
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3"
          onClick={() => navigate('/')}
        >
          <Home className="w-5 h-5" />
          Voir le site
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          onClick={onLogout}
        >
          <LogOut className="w-5 h-5" />
          Déconnexion
        </Button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
