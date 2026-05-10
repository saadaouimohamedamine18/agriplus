import { useNavigate, useLocation } from 'react-router';
import { Home, Settings, Bell, History, User, FileText, Users, BarChart3, MessageSquare } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
}

interface BottomNavProps {
  role: 'agriculteur' | 'technicien' | 'admin';
}

export default function BottomNav({ role }: BottomNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: Record<string, NavItem[]> = {
    agriculteur: [
      { icon: Home, label: 'Accueil', path: '/agriculteur' },
      { icon: Settings, label: 'Machine', path: '/agriculteur/machine' },
      { icon: FileText, label: 'Réclamation', path: '/agriculteur/reclamation' },
      { icon: History, label: 'Historique', path: '/agriculteur/history' },
      { icon: User, label: 'Profil', path: '/profile' },
    ],
    technicien: [
      { icon: Home, label: 'Accueil', path: '/technicien' },
      { icon: FileText, label: 'Réclamations', path: '/technicien/reclamations' },
      { icon: MessageSquare, label: 'Chat', path: '/chat' },
      { icon: User, label: 'Profil', path: '/profile' },
    ],
    admin: [
      { icon: BarChart3, label: 'Tableau', path: '/admin' },
      { icon: Users, label: 'Utilisateurs', path: '/admin/users' },
      { icon: FileText, label: 'Affecter', path: '/admin/assign' },
      { icon: MessageSquare, label: 'Chat', path: '/chat' },
      { icon: User, label: 'Profil', path: '/profile' },
    ],
  };

  const items = navItems[role];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#C8E6C9] safe-area-bottom">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all duration-200 min-w-[60px]",
                isActive
                  ? "text-[#2E7D32] bg-[#F1F8E9]"
                  : "text-[#4E4E4E] hover:text-[#2E7D32] hover:bg-[#F1F8E9]/50"
              )}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
