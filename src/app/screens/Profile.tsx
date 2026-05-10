import { useNavigate } from 'react-router';
import { ArrowLeft, User, Mail, Phone, MapPin, LogOut, Edit2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import GreenButton from '../components/GreenButton';

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const machines = [
    { id: 1, nom: 'Machine A', type: 'Tri optique', etat: 'Active' },
    { id: 2, nom: 'Machine B', type: 'Tri pondéral', etat: 'Active' },
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9]">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-20 rounded-b-3xl">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-white text-2xl font-bold">Mon Profil</h1>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <User size={40} className="text-white" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-lg">
              <Edit2 size={14} className="text-[#2E7D32]" />
            </button>
          </div>
          <h2 className="text-white text-xl font-bold mt-4">
            {user?.prenom} {user?.nom}
          </h2>
          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-white/20 text-white text-sm">
            {user?.role === 'agriculteur' ? 'Agriculteur' : user?.role === 'technicien' ? 'Technicien' : 'Administrateur'}
          </span>
        </div>
      </div>

      <div className="px-6 -mt-12 space-y-4 pb-20">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <h3 className="text-[#1B5E20] font-bold">Informations personnelles</h3>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-[#F1F8E9] rounded-xl">
              <Mail size={20} className="text-[#2E7D32]" />
              <div>
                <p className="text-[#4E4E4E] text-xs">Email</p>
                <p className="text-[#1B5E20] text-sm font-medium">{user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-[#F1F8E9] rounded-xl">
              <Phone size={20} className="text-[#2E7D32]" />
              <div>
                <p className="text-[#4E4E4E] text-xs">Téléphone</p>
                <p className="text-[#1B5E20] text-sm font-medium">{user?.telephone || 'Non renseigné'}</p>
              </div>
            </div>

            {user?.adresse && (
              <div className="flex items-center gap-3 p-3 bg-[#F1F8E9] rounded-xl">
                <MapPin size={20} className="text-[#2E7D32]" />
                <div>
                  <p className="text-[#4E4E4E] text-xs">Adresse</p>
                  <p className="text-[#1B5E20] text-sm font-medium">{user.adresse}</p>
                  {user?.region && (
                    <p className="text-[#4E4E4E] text-xs mt-1">{user.region}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          <GreenButton
            fullWidth
            variant="outlined"
            onClick={() => alert('Fonctionnalité de modification du profil bientôt disponible')}
          >
            <span className="flex items-center justify-center gap-2">
              <Edit2 size={18} />
              Modifier profil
            </span>
          </GreenButton>
        </div>

        {user?.role === 'agriculteur' && machines.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[#1B5E20] font-bold">Mes Machines</h3>
              <button
                onClick={() => navigate('/agriculteur/add-machine')}
                className="text-[#2E7D32] text-sm font-medium hover:underline"
              >
                + Ajouter
              </button>
            </div>
            <div className="space-y-2">
              {machines.map((machine) => (
                <div key={machine.id} className="flex items-center justify-between p-3 bg-[#F1F8E9] rounded-xl">
                  <div>
                    <p className="text-[#1B5E20] font-medium text-sm">{machine.nom}</p>
                    <p className="text-[#4E4E4E] text-xs mt-1">{machine.type}</p>
                  </div>
                  <span className="text-[#388E3C] text-xs font-medium">{machine.etat}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-red-200 text-red-600 hover:bg-red-50 transition-all font-medium"
        >
          <LogOut size={20} />
          Se déconnecter
        </button>
      </div>
    </div>
  );
}
