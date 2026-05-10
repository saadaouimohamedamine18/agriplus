import { useState } from 'react';
import { useNavigate } from 'react-router';
import { FileText } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import StatusBadge from '../../components/StatusBadge';

const reclamations = [
  { id: 48, sujet: 'Machine #2 - Calibrage incorrect', status: 'pending' as const, agriculteur: 'Jean Dupont', dateRec: '2026-05-09 14:30' },
  { id: 47, sujet: 'Problème de connexion IoT', status: 'in_progress' as const, agriculteur: 'Marie Martin', dateRec: '2026-05-09 13:15' },
  { id: 46, sujet: 'Capteur de poids défaillant', status: 'pending' as const, agriculteur: 'Pierre Bernard', dateRec: '2026-05-08 16:20' },
  { id: 45, sujet: 'Machine #1 - Calibrage incorrect', status: 'resolved' as const, agriculteur: 'Sophie Dubois', dateRec: '2026-05-08 11:00' },
  { id: 44, sujet: 'Erreur tri automatique', status: 'resolved' as const, agriculteur: 'Luc Petit', dateRec: '2026-05-07 09:45' },
  { id: 43, sujet: 'Maintenance préventive', status: 'in_progress' as const, agriculteur: 'Anne Moreau', dateRec: '2026-05-07 08:30' },
];

export default function ReclamationsList() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'pending' | 'in_progress' | 'resolved'>('all');

  const filteredReclamations = reclamations.filter(rec =>
    filter === 'all' || rec.status === filter
  );

  const tabs = [
    { key: 'all', label: 'Tous', count: reclamations.length },
    { key: 'pending', label: 'En attente', count: reclamations.filter(r => r.status === 'pending').length },
    { key: 'in_progress', label: 'En cours', count: reclamations.filter(r => r.status === 'in_progress').length },
    { key: 'resolved', label: 'Résolus', count: reclamations.filter(r => r.status === 'resolved').length },
  ] as const;

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Réclamations</h1>
      </div>

      <div className="px-6 py-4 space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                filter === tab.key
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white text-[#4E4E4E] hover:bg-[#F1F8E9]'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredReclamations.map(rec => (
            <button
              key={rec.id}
              onClick={() => navigate(`/technicien/reclamation/${rec.id}`)}
              className="w-full text-left bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center flex-shrink-0">
                  <FileText size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-[#1B5E20] font-medium">#{rec.id} - {rec.sujet}</p>
                    <StatusBadge status={rec.status} />
                  </div>
                  <p className="text-[#4E4E4E] text-sm">Agriculteur: {rec.agriculteur}</p>
                  <p className="text-[#4E4E4E] text-xs mt-1">{rec.dateRec}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredReclamations.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center">
            <FileText size={64} className="text-[#C8E6C9] mx-auto mb-4" />
            <p className="text-[#4E4E4E] font-medium">Aucune réclamation</p>
            <p className="text-[#4E4E4E] text-sm mt-2">
              Aucune réclamation dans cette catégorie
            </p>
          </div>
        )}
      </div>

      <BottomNav role="technicien" />
    </div>
  );
}
