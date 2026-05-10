import { useNavigate } from 'react-router';
import { Users, Wrench, FileText, Settings, User } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import BottomNav from '../../components/BottomNav';
import { useAuth } from '../../context/AuthContext';

const monthlyData = [
  { month: 'Jan', reclamations: 12 },
  { month: 'Fév', reclamations: 15 },
  { month: 'Mar', reclamations: 18 },
  { month: 'Avr', reclamations: 14 },
  { month: 'Mai', reclamations: 24 },
];

const roleData = [
  { name: 'Agriculteurs', value: 45, color: '#2E7D32' },
  { name: 'Techniciens', value: 12, color: '#4CAF50' },
  { name: 'Admins', value: 3, color: '#81C784' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { icon: Users, label: 'Total Agriculteurs', value: '45', color: 'from-[#2E7D32] to-[#4CAF50]' },
    { icon: Wrench, label: 'Total Techniciens', value: '12', color: 'from-[#4CAF50] to-[#81C784]' },
    { icon: FileText, label: 'Réclamations ce mois', value: '24', color: 'from-yellow-500 to-yellow-600' },
    { icon: Settings, label: 'Machines opérationnelles', value: '87', color: 'from-green-500 to-green-600' },
  ];

  const recentActivity = [
    { action: 'Nouveau agriculteur inscrit', user: 'Marie Durand', time: '5 min ago' },
    { action: 'Réclamation #48 assignée', user: 'Tech. Jean Martin', time: '15 min ago' },
    { action: 'Machine #5 activée', user: 'Pierre Bernard', time: '1h ago' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-white/80 text-sm mt-1">Bienvenue, {user?.prenom || 'Admin'}</p>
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
          <h3 className="text-[#1B5E20] font-bold mb-4">Réclamations par mois</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#C8E6C9" />
              <XAxis dataKey="month" stroke="#4E4E4E" fontSize={12} />
              <YAxis stroke="#4E4E4E" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #C8E6C9',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="reclamations" fill="#2E7D32" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-4">Répartition des rôles</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={roleData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
              >
                {roleData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-3">Activité récente</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-[#F1F8E9] rounded-xl">
                <div className="w-2 h-2 rounded-full bg-[#2E7D32] mt-2" />
                <div className="flex-1">
                  <p className="text-[#1B5E20] text-sm font-medium">{activity.action}</p>
                  <p className="text-[#4E4E4E] text-xs mt-1">{activity.user} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/admin/users')}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
          >
            <Users size={32} className="text-[#2E7D32] mx-auto mb-2" />
            <p className="text-[#1B5E20] text-sm font-medium text-center">Gérer utilisateurs</p>
          </button>
          <button
            onClick={() => navigate('/admin/assign')}
            className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
          >
            <Wrench size={32} className="text-[#2E7D32] mx-auto mb-2" />
            <p className="text-[#1B5E20] text-sm font-medium text-center">Affecter technicien</p>
          </button>
        </div>
      </div>

      <BottomNav role="admin" />
    </div>
  );
}
