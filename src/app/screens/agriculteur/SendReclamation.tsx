import { useState } from 'react';
import { Check } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import InputField from '../../components/InputField';
import GreenButton from '../../components/GreenButton';
import StatusBadge from '../../components/StatusBadge';

export default function SendReclamation() {
  const [sujet, setSujet] = useState('');
  const [description, setDescription] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSujet('');
      setDescription('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Envoyer une Réclamation</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <InputField
            label="Sujet"
            placeholder="Ex: Problème de tri machine #2"
            value={sujet}
            onChange={(e) => setSujet(e.target.value)}
          />

          <div>
            <label className="block text-[#1B5E20] text-sm mb-2">Description</label>
            <textarea
              className="w-full min-h-[150px] px-4 py-3 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] placeholder:text-[#4E4E4E]/50 focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/20 transition-all duration-200 resize-none"
              placeholder="Décrivez votre problème en détail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between bg-[#F1F8E9] rounded-xl p-4">
            <span className="text-[#1B5E20] text-sm font-medium">Statut initial</span>
            <StatusBadge status="pending" />
          </div>
        </div>

        <GreenButton
          fullWidth
          onClick={handleSubmit}
          disabled={!sujet || !description}
        >
          Envoyer
        </GreenButton>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-3">Mes réclamations récentes</h3>
          <div className="space-y-3">
            {[
              { id: 45, sujet: 'Machine #1 - Calibrage incorrect', status: 'resolved' as const, date: '2026-05-08' },
              { id: 44, sujet: 'Problème de connexion IoT', status: 'in_progress' as const, date: '2026-05-07' },
            ].map((rec) => (
              <div key={rec.id} className="flex items-start justify-between p-3 bg-[#F1F8E9] rounded-xl">
                <div className="flex-1">
                  <p className="text-[#1B5E20] text-sm font-medium">#{rec.id} - {rec.sujet}</p>
                  <p className="text-[#4E4E4E] text-xs mt-1">{rec.date}</p>
                </div>
                <StatusBadge status={rec.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] mx-auto flex items-center justify-center mb-4">
              <Check size={40} className="text-white" />
            </div>
            <h3 className="text-[#1B5E20] text-xl font-bold">Réclamation envoyée!</h3>
            <p className="text-[#4E4E4E] mt-2">Un technicien va traiter votre demande</p>
          </div>
        </div>
      )}

      <BottomNav role="agriculteur" />
    </div>
  );
}
