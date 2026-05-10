import { useState } from 'react';
import { useNavigate } from 'react-router';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Settings, ChevronDown } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import StatusBadge from '../../components/StatusBadge';
import GreenButton from '../../components/GreenButton';

const machines = [
  { id: 1, nom: 'Machine A', type: 'Tri optique', etat: 'active' },
  { id: 2, nom: 'Machine B', type: 'Tri pondéral', etat: 'active' },
  { id: 3, nom: 'Machine C', type: 'Tri optique', etat: 'waiting' },
];

const chartData = [
  { time: '08:00', poids: 12.5 },
  { time: '09:00', poids: 18.2 },
  { time: '10:00', poids: 24.7 },
  { time: '11:00', poids: 31.3 },
  { time: '12:00', poids: 29.8 },
  { time: '13:00', poids: 35.4 },
  { time: '14:00', poids: 38.6 },
];

export default function MachineMonitor() {
  const navigate = useNavigate();
  const [selectedMachine, setSelectedMachine] = useState(machines[0]);
  const [showDropdown, setShowDropdown] = useState(false);

  const liveData = {
    taille: '6.2 cm',
    poids: '142 g',
    type: 'Pomme Golden',
    etat: 'active' as const,
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Surveillance Machine</h1>
      </div>

      <div className="px-6 -mt-4 space-y-4">
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-[#C8E6C9]"
          >
            <div>
              <p className="text-[#1B5E20] font-medium">{selectedMachine.nom}</p>
              <p className="text-[#4E4E4E] text-sm">{selectedMachine.type}</p>
            </div>
            <ChevronDown className="text-[#2E7D32]" />
          </button>
          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#C8E6C9] overflow-hidden z-10">
              {machines.map((machine) => (
                <button
                  key={machine.id}
                  onClick={() => {
                    setSelectedMachine(machine);
                    setShowDropdown(false);
                  }}
                  className="w-full p-4 text-left hover:bg-[#F1F8E9] transition-colors border-b border-[#C8E6C9] last:border-0"
                >
                  <p className="text-[#1B5E20] font-medium">{machine.nom}</p>
                  <p className="text-[#4E4E4E] text-sm">{machine.type}</p>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[#1B5E20] font-bold">Données en direct</h3>
            <StatusBadge status={liveData.etat} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs">Taille du produit</p>
              <p className="text-[#1B5E20] text-2xl font-bold mt-1">{liveData.taille}</p>
            </div>
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs">Poids</p>
              <p className="text-[#1B5E20] text-2xl font-bold mt-1">{liveData.poids}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] rounded-xl p-4 text-white">
            <p className="text-white/80 text-xs">Type détecté (IA)</p>
            <p className="text-white text-xl font-bold mt-1 flex items-center gap-2">
              {liveData.type}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-4">Poids total trié (kg) - Aujourd'hui</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#C8E6C9" />
              <XAxis dataKey="time" stroke="#4E4E4E" fontSize={12} />
              <YAxis stroke="#4E4E4E" fontSize={12} label={{ value: 'kg', angle: -90, position: 'insideLeft' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #C8E6C9',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => [`${value} kg`, 'Poids']}
              />
              <Line
                type="monotone"
                dataKey="poids"
                stroke="#2E7D32"
                strokeWidth={3}
                dot={{ fill: '#2E7D32', r: 4 }}
                name="Poids"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <GreenButton fullWidth variant="outlined" onClick={() => navigate('/agriculteur/history')}>
          Voir l'historique de tri
        </GreenButton>
      </div>

      <BottomNav role="agriculteur" />
    </div>
  );
}
