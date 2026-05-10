import { useNavigate } from 'react-router';
import { Sprout, Settings, Package, Bell, FileText, History, User } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import { useAuth } from '../../context/AuthContext';

export default function AgriculteurDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { icon: Sprout, label: 'Produits triés', value: '2,847', color: 'from-[#2E7D32] to-[#4CAF50]' },
    { icon: Settings, label: 'Machines actives', value: '3', color: 'from-[#4CAF50] to-[#81C784]' },
    { icon: Package, label: 'Total produits', value: '15,234', color: 'from-[#81C784] to-[#4CAF50]' },
    { icon: Bell, label: 'Notifications', value: '5', color: 'from-[#388E3C] to-[#2E7D32]' },
  ];

  const notifications = [
    { id: 1, title: 'Machine #2 a terminé le tri', time: '5 min ago', unread: true },
    { id: 2, title: 'Nouveau produit détecté: Pomme Golden', time: '12 min ago', unread: true },
    { id: 3, title: 'Réclamation #45 résolue', time: '1h ago', unread: false },
  ];

  const quickActions = [
    { icon: Settings, label: 'Voir machine', path: '/agriculteur/machine' },
    { icon: Package, label: 'Ajouter machine', path: '/agriculteur/add-machine' },
    { icon: FileText, label: 'Envoyer réclamation', path: '/agriculteur/reclamation' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-2xl font-bold">Bonjour, {user?.prenom || 'Agriculteur'}!</h1>
            <p className="text-white/80 text-sm mt-1">Bienvenue sur AgriPlus</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
            <User className="text-white" size={24} />
          </div>
        </div>
      </div>

      <div className="px-6 -mt-6 space-y-6">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9]"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                  <Icon size={20} className="text-white" />
                </div>
                <p className="text-2xl font-bold text-[#1B5E20]">{stat.value}</p>
                <p className="text-[#4E4E4E] text-xs mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1B5E20] font-bold">Notifications récentes</h3>
            <button
              onClick={() => navigate('/agriculteur/notifications')}
              className="text-[#2E7D32] text-sm hover:underline"
            >
              Voir tout
            </button>
          </div>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`flex items-start gap-3 p-3 rounded-xl ${
                  notif.unread ? 'bg-[#F1F8E9]' : 'bg-white'
                }`}
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${notif.unread ? 'bg-[#2E7D32]' : 'bg-[#C8E6C9]'}`} />
                <div className="flex-1">
                  <p className="text-[#1B5E20] text-sm font-medium">{notif.title}</p>
                  <p className="text-[#4E4E4E] text-xs mt-1">{notif.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[#1B5E20] font-bold mb-3">Actions rapides</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  onClick={() => navigate(action.path)}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all flex flex-col items-center gap-2"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F1F8E9] flex items-center justify-center">
                    <Icon size={24} className="text-[#2E7D32]" />
                  </div>
                  <span className="text-[#1B5E20] text-xs text-center">{action.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav role="agriculteur" />
    </div>
  );
}
