import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import GreenButton from '../../components/GreenButton';
import StatusBadge from '../../components/StatusBadge';

const reclamations = [
  { id: 48, sujet: 'Machine #2 - Calibrage incorrect', agriculteur: 'Jean Dupont' },
  { id: 47, sujet: 'Problème de connexion IoT', agriculteur: 'Marie Martin' },
  { id: 46, sujet: 'Capteur de poids défaillant', agriculteur: 'Pierre Bernard' },
];

const technicians = [
  { id: 1, nom: 'Martin', prenom: 'Jean', specialite: 'Électronique', zone: 'Nord' },
  { id: 2, nom: 'Petit', prenom: 'Luc', specialite: 'Mécanique', zone: 'Sud' },
  { id: 3, nom: 'Dubois', prenom: 'Marc', specialite: 'Informatique', zone: 'Est' },
];

export default function AssignTechnician() {
  const [selectedReclamation, setSelectedReclamation] = useState(reclamations[0]);
  const [selectedTechnician, setSelectedTechnician] = useState(technicians[0]);
  const [showReclamationDropdown, setShowReclamationDropdown] = useState(false);
  const [showTechnicianDropdown, setShowTechnicianDropdown] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAssign = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Affecter un Technicien</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <div>
            <label className="block text-[#1B5E20] text-sm mb-2 font-medium">
              Sélectionner une réclamation
            </label>
            <div className="relative">
              <button
                onClick={() => setShowReclamationDropdown(!showReclamationDropdown)}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border-2 border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
              >
                <div className="text-left">
                  <p className="text-[#1B5E20] font-medium text-sm">
                    #{selectedReclamation.id} - {selectedReclamation.sujet}
                  </p>
                  <p className="text-[#4E4E4E] text-xs mt-1">
                    Agriculteur: {selectedReclamation.agriculteur}
                  </p>
                </div>
                <ChevronDown className="text-[#2E7D32] flex-shrink-0 ml-2" size={20} />
              </button>
              {showReclamationDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#C8E6C9] overflow-hidden z-10 max-h-60 overflow-y-auto">
                  {reclamations.map((rec) => (
                    <button
                      key={rec.id}
                      onClick={() => {
                        setSelectedReclamation(rec);
                        setShowReclamationDropdown(false);
                      }}
                      className="w-full p-4 text-left hover:bg-[#F1F8E9] transition-colors border-b border-[#C8E6C9] last:border-0"
                    >
                      <p className="text-[#1B5E20] font-medium text-sm">
                        #{rec.id} - {rec.sujet}
                      </p>
                      <p className="text-[#4E4E4E] text-xs mt-1">
                        Agriculteur: {rec.agriculteur}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[#1B5E20] text-sm mb-2 font-medium">
              Sélectionner un technicien
            </label>
            <div className="relative">
              <button
                onClick={() => setShowTechnicianDropdown(!showTechnicianDropdown)}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between border-2 border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
              >
                <div className="text-left">
                  <p className="text-[#1B5E20] font-medium text-sm">
                    {selectedTechnician.prenom} {selectedTechnician.nom}
                  </p>
                  <p className="text-[#4E4E4E] text-xs mt-1">
                    {selectedTechnician.specialite} • Zone: {selectedTechnician.zone}
                  </p>
                </div>
                <ChevronDown className="text-[#2E7D32] flex-shrink-0 ml-2" size={20} />
              </button>
              {showTechnicianDropdown && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#C8E6C9] overflow-hidden z-10">
                  {technicians.map((tech) => (
                    <button
                      key={tech.id}
                      onClick={() => {
                        setSelectedTechnician(tech);
                        setShowTechnicianDropdown(false);
                      }}
                      className="w-full p-4 text-left hover:bg-[#F1F8E9] transition-colors border-b border-[#C8E6C9] last:border-0"
                    >
                      <p className="text-[#1B5E20] font-medium text-sm">
                        {tech.prenom} {tech.nom}
                      </p>
                      <p className="text-[#4E4E4E] text-xs mt-1">
                        {tech.specialite} • Zone: {tech.zone}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-3">Résumé de l'affectation</h3>
          <div className="space-y-3">
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs mb-1">Réclamation</p>
              <p className="text-[#1B5E20] font-medium text-sm">
                #{selectedReclamation.id} - {selectedReclamation.sujet}
              </p>
            </div>
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs mb-1">Technicien assigné</p>
              <p className="text-[#1B5E20] font-medium text-sm">
                {selectedTechnician.prenom} {selectedTechnician.nom}
              </p>
              <p className="text-[#4E4E4E] text-xs mt-1">
                {selectedTechnician.specialite} • {selectedTechnician.zone}
              </p>
            </div>
          </div>
        </div>

        <GreenButton fullWidth onClick={handleAssign}>
          Affecter
        </GreenButton>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-3">Affectations récentes</h3>
          <div className="space-y-3">
            {[
              { recId: 45, techName: 'Jean Martin', status: 'resolved' as const, date: '2026-05-08' },
              { recId: 44, techName: 'Luc Petit', status: 'in_progress' as const, date: '2026-05-07' },
            ].map((assignment, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-[#F1F8E9] rounded-xl">
                <div className="flex-1">
                  <p className="text-[#1B5E20] text-sm font-medium">
                    Réclamation #{assignment.recId}
                  </p>
                  <p className="text-[#4E4E4E] text-xs mt-1">
                    {assignment.techName} • {assignment.date}
                  </p>
                </div>
                <StatusBadge status={assignment.status} />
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
            <h3 className="text-[#1B5E20] text-xl font-bold">Technicien affecté!</h3>
            <p className="text-[#4E4E4E] mt-2">
              {selectedTechnician.prenom} {selectedTechnician.nom} a été notifié
            </p>
          </div>
        </div>
      )}

      <BottomNav role="admin" />
    </div>
  );
}
