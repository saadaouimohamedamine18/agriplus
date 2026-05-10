import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, User } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import GreenButton from '../../components/GreenButton';
import InputField from '../../components/InputField';

interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'agriculteur' | 'technicien' | 'admin';
  avatar?: string;
}

const mockUsers: User[] = [
  { id: 1, nom: 'Dupont', prenom: 'Jean', email: 'jean.dupont@agrisort.fr', role: 'agriculteur' },
  { id: 2, nom: 'Martin', prenom: 'Marie', email: 'marie.martin@agrisort.fr', role: 'agriculteur' },
  { id: 3, nom: 'Bernard', prenom: 'Pierre', email: 'pierre.bernard@agrisort.fr', role: 'technicien' },
  { id: 4, nom: 'Dubois', prenom: 'Sophie', email: 'sophie.dubois@agrisort.fr', role: 'agriculteur' },
  { id: 5, nom: 'Petit', prenom: 'Luc', email: 'luc.petit@agrisort.fr', role: 'technicien' },
];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | 'agriculteur' | 'technicien' | 'admin'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredUsers = users.filter(user => {
    const matchesSearch = `${user.prenom} ${user.nom} ${user.email}`.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const roleColors = {
    agriculteur: 'bg-green-100 text-green-700',
    technicien: 'bg-blue-100 text-blue-700',
    admin: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Gestion Utilisateurs</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4E4E4E]" size={20} />
          <input
            type="text"
            placeholder="Rechercher par nom, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] placeholder:text-[#4E4E4E]/50 focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#4CAF50]/20"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'agriculteur', 'technicien', 'admin'].map((filter) => (
            <button
              key={filter}
              onClick={() => setRoleFilter(filter as typeof roleFilter)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                roleFilter === filter
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white text-[#4E4E4E] hover:bg-[#F1F8E9]'
              }`}
            >
              {filter === 'all' ? 'Tous' : filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-[#4E4E4E] text-sm">{filteredUsers.length} utilisateur(s)</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="text-white" size={24} />
          </button>
        </div>

        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center flex-shrink-0">
                  <User size={24} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-[#1B5E20] font-medium">
                    {user.prenom} {user.nom}
                  </p>
                  <p className="text-[#4E4E4E] text-sm">{user.email}</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${roleColors[user.role]}`}>
                    {user.role}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-xl bg-[#F1F8E9] flex items-center justify-center hover:bg-[#C8E6C9] transition-all">
                    <Edit2 size={16} className="text-[#2E7D32]" />
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center hover:bg-red-100 transition-all">
                    <Trash2 size={16} className="text-red-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center">
            <User size={64} className="text-[#C8E6C9] mx-auto mb-4" />
            <p className="text-[#4E4E4E] font-medium">Aucun utilisateur trouvé</p>
            <p className="text-[#4E4E4E] text-sm mt-2">
              Essayez de modifier vos filtres
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-[#1B5E20] text-xl font-bold mb-4">Ajouter Utilisateur</h3>
            <div className="space-y-3">
              <InputField label="Prénom" placeholder="Jean" />
              <InputField label="Nom" placeholder="Dupont" />
              <InputField label="Email" type="email" placeholder="email@agrisort.fr" />
              <div>
                <label className="block text-[#1B5E20] text-sm mb-2">Rôle</label>
                <select className="w-full h-12 px-4 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] focus:border-[#2E7D32] focus:outline-none">
                  <option>Agriculteur</option>
                  <option>Technicien</option>
                  <option>Admin</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <GreenButton variant="outlined" fullWidth onClick={() => setShowAddModal(false)}>
                  Annuler
                </GreenButton>
                <GreenButton fullWidth onClick={() => setShowAddModal(false)}>
                  Ajouter
                </GreenButton>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNav role="admin" />
    </div>
  );
}
