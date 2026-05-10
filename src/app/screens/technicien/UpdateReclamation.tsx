import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ChevronDown, Bell, Check } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import StatusBadge from '../../components/StatusBadge';
import GreenButton from '../../components/GreenButton';

export default function UpdateReclamation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'pending' | 'in_progress' | 'resolved'>('pending');
  const [note, setNote] = useState('');
  const [sendNotification, setSendNotification] = useState(true);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const reclamation = {
    id: id || '48',
    sujet: 'Machine #2 - Calibrage incorrect',
    description: 'Le calibrage des pommes semble incorrect. Les pommes de taille moyenne sont rejetées alors qu\'elles devraient être acceptées.',
    agriculteur: 'Jean Dupont',
    dateRec: '2026-05-09 14:30',
    status: 'pending' as const,
  };

  const handleUpdate = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/technicien/reclamations');
    }, 2000);
  };

  const statusOptions: Array<{ value: 'pending' | 'in_progress' | 'resolved'; label: string }> = [
    { value: 'pending', label: 'En attente' },
    { value: 'in_progress', label: 'En cours' },
    { value: 'resolved', label: 'Résolu' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Réclamation #{reclamation.id}</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <div>
            <p className="text-[#4E4E4E] text-xs mb-1">Sujet</p>
            <p className="text-[#1B5E20] font-medium">{reclamation.sujet}</p>
          </div>

          <div>
            <p className="text-[#4E4E4E] text-xs mb-1">Description</p>
            <p className="text-[#1B5E20] text-sm">{reclamation.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-[#4E4E4E] text-xs mb-1">Agriculteur</p>
              <p className="text-[#1B5E20] text-sm font-medium">{reclamation.agriculteur}</p>
            </div>
            <div>
              <p className="text-[#4E4E4E] text-xs mb-1">Date</p>
              <p className="text-[#1B5E20] text-sm">{reclamation.dateRec}</p>
            </div>
          </div>

          <div>
            <p className="text-[#4E4E4E] text-xs mb-1">Statut actuel</p>
            <StatusBadge status={reclamation.status} />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <h3 className="text-[#1B5E20] font-bold">Mettre à jour</h3>

          <div>
            <label className="block text-[#1B5E20] text-sm mb-2">Nouveau statut</label>
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border-2 border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
              >
                <StatusBadge status={status} />
                <ChevronDown className="text-[#2E7D32]" size={20} />
              </button>
              {showStatusDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#C8E6C9] overflow-hidden z-10">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setStatus(option.value);
                        setShowStatusDropdown(false);
                      }}
                      className="w-full p-4 text-left hover:bg-[#F1F8E9] transition-colors border-b border-[#C8E6C9] last:border-0"
                    >
                      <StatusBadge status={option.value} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[#1B5E20] text-sm mb-2">Note (optionnel)</label>
            <textarea
              className="w-full min-h-[100px] px-4 py-3 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] placeholder:text-[#4E4E4E]/50 focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/20 transition-all duration-200 resize-none"
              placeholder="Ajouter une note sur l'intervention..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between bg-[#F1F8E9] rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-[#2E7D32]" />
              <span className="text-[#1B5E20] text-sm font-medium">Envoyer notification</span>
            </div>
            <button
              onClick={() => setSendNotification(!sendNotification)}
              className={`w-12 h-6 rounded-full transition-all ${
                sendNotification ? 'bg-[#2E7D32]' : 'bg-[#C8E6C9]'
              }`}
            >
              <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                sendNotification ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          </div>
        </div>

        <GreenButton fullWidth onClick={handleUpdate}>
          Mettre à jour
        </GreenButton>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] mx-auto flex items-center justify-center mb-4">
              <Check size={40} className="text-white" />
            </div>
            <h3 className="text-[#1B5E20] text-xl font-bold">Mise à jour réussie!</h3>
            <p className="text-[#4E4E4E] mt-2">La réclamation a été mise à jour</p>
          </div>
        </div>
      )}

      <BottomNav role="technicien" />
    </div>
  );
}
