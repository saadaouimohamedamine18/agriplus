import { useNavigate } from 'react-router';
import { FileText, Clock, CheckCircle, AlertCircle, User } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import StatusBadge from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';

export default function TechnicienDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { icon: FileText, label: 'Réclamations totales', value: '24', color: 'from-[#2E7D32] to-[#4CAF50]' },
    { icon: Clock, label: 'En attente', value: '8', color: 'from-yellow-500 to-yellow-600' },
    { icon: AlertCircle, label: 'En cours', value: '5', color: 'from-blue-500 to-blue-600' },
    { icon: CheckCircle, label: 'Résolues', value: '11', color: 'from-green-500 to-green-600' },
  ];

  const recentReclamations = [
    { id: 48, sujet: 'Machine #2 - Calibrage incorrect', status: 'pending' as const, agriculteur: 'Jean Dupont', date: '2026-05-09' },
    { id: 47, sujet: 'Problème de connexion IoT', status: 'in_progress' as const, agriculteur: 'Marie Martin', date: '2026-05-09' },
    { id: 46, sujet: 'Capteur de poids défaillant', status: 'pending' as const, agriculteur: 'Pierre Bernard', date: '2026-05-08' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-2xl font-bold">Bonjour, {user?.prenom || 'Technicien'}!</h1>
            <p className="text-white/80 text-sm mt-1">Tableau de bord technicien</p>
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
            <h3 className="text-[#1B5E20] font-bold">Réclamations récentes</h3>
            <button
              onClick={() => navigate('/technicien/reclamations')}
              className="text-[#2E7D32] text-sm hover:underline"
            >
              Voir tout
            </button>
          </div>
          <div className="space-y-3">
            {recentReclamations.map((rec) => (
              <button
                key={rec.id}
                onClick={() => navigate(`/technicien/reclamation/${rec.id}`)}
                className="w-full text-left p-4 bg-[#F1F8E9] rounded-xl hover:border-2 hover:border-[#2E7D32] transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <p className="text-[#1B5E20] font-medium text-sm">#{rec.id} - {rec.sujet}</p>
                  <StatusBadge status={rec.status} />
                </div>
                <p className="text-[#4E4E4E] text-xs">Agriculteur: {rec.agriculteur}</p>
                <p className="text-[#4E4E4E] text-xs mt-1">{rec.date}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-3">Mes interventions aujourd'hui</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-[#F1F8E9] rounded-xl">
              <CheckCircle size={20} className="text-[#388E3C]" />
              <div className="flex-1">
                <p className="text-[#1B5E20] text-sm font-medium">Machine #1 - Maintenance</p>
                <p className="text-[#4E4E4E] text-xs">Complété à 10:30</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-[#F1F8E9] rounded-xl">
              <AlertCircle size={20} className="text-blue-600" />
              <div className="flex-1">
                <p className="text-[#1B5E20] text-sm font-medium">Machine #3 - Réparation capteur</p>
                <p className="text-[#4E4E4E] text-xs">En cours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav role="technicien" />
    </div>
  );
}
