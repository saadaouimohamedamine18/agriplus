import { useState } from 'react';
import { Calendar, Download, Package, X } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import GreenButton from '../../components/GreenButton';

const allHistoryData = [
  { id: 1, action: 'Tri Pomme Golden', zone: 'Machine A - Zone 1', dateAction: '2026-05-09 14:30', quantite: 450 },
  { id: 2, action: 'Tri Pomme Granny', zone: 'Machine A - Zone 2', dateAction: '2026-05-09 13:15', quantite: 320 },
  { id: 3, action: 'Tri Tomate Roma', zone: 'Machine B - Zone 1', dateAction: '2026-05-09 11:00', quantite: 580 },
  { id: 4, action: 'Tri Orange Valencia', zone: 'Machine C - Zone 1', dateAction: '2026-05-09 09:45', quantite: 210 },
  { id: 5, action: 'Tri Pomme Golden', zone: 'Machine A - Zone 1', dateAction: '2026-05-08 16:20', quantite: 390 },
  { id: 6, action: 'Tri Carotte', zone: 'Machine B - Zone 2', dateAction: '2026-05-08 14:10', quantite: 720 },
  { id: 7, action: 'Tri Pomme Granny', zone: 'Machine A - Zone 2', dateAction: '2026-05-07 15:30', quantite: 280 },
  { id: 8, action: 'Tri Tomate Roma', zone: 'Machine B - Zone 1', dateAction: '2026-05-07 10:20', quantite: 510 },
];

export default function SortingHistory() {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [filteredData, setFilteredData] = useState(allHistoryData);

  const handleFilter = () => {
    if (!startDate && !endDate) {
      setFilteredData(allHistoryData);
      setShowDatePicker(false);
      return;
    }

    const filtered = allHistoryData.filter(item => {
      const itemDate = new Date(item.dateAction.split(' ')[0]);
      const start = startDate ? new Date(startDate) : new Date('2000-01-01');
      const end = endDate ? new Date(endDate) : new Date('2100-01-01');

      return itemDate >= start && itemDate <= end;
    });

    setFilteredData(filtered);
    setShowDatePicker(false);
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    setFilteredData(allHistoryData);
    setShowDatePicker(false);
  };

  const totalQuantite = filteredData.reduce((sum, item) => sum + item.quantite, 0);

  const handleExportPDF = () => {
    // Simuler l'export PDF
    alert('Export PDF en cours...\n\nLe fichier sera téléchargé dans quelques instants.');
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Historique de Tri</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="flex gap-3">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex-1 bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
          >
            <Calendar size={20} className="text-[#2E7D32]" />
            <div className="text-left">
              <p className="text-[#1B5E20] font-medium text-sm">Filtrer par date</p>
              <p className="text-[#4E4E4E] text-xs">
                {startDate || endDate ? `${startDate || '...'} - ${endDate || '...'}` : 'Toutes les dates'}
              </p>
            </div>
          </button>
          <button
            onClick={handleExportPDF}
            className="bg-white rounded-xl p-4 shadow-sm border border-[#C8E6C9] hover:border-[#2E7D32] transition-all"
          >
            <Download size={20} className="text-[#2E7D32]" />
          </button>
        </div>

        {showDatePicker && (
          <div className="bg-white rounded-2xl p-5 shadow-lg border-2 border-[#2E7D32] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[#1B5E20] font-bold">Sélectionner une période</h3>
              <button onClick={() => setShowDatePicker(false)}>
                <X size={20} className="text-[#4E4E4E]" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[#1B5E20] text-sm mb-2">Date de début</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] focus:border-[#2E7D32] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#1B5E20] text-sm mb-2">Date de fin</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-white border-2 border-[#C8E6C9] text-[#1B5E20] focus:border-[#2E7D32] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 h-12 rounded-xl border-2 border-[#C8E6C9] text-[#4E4E4E] hover:bg-[#F1F8E9] transition-all font-medium"
              >
                Réinitialiser
              </button>
              <button
                onClick={handleFilter}
                className="flex-1 h-12 rounded-xl bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white font-medium hover:shadow-lg transition-all"
              >
                Appliquer
              </button>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#1B5E20] font-bold">Résumé</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs">Total produits triés</p>
              <p className="text-[#2E7D32] text-2xl font-bold mt-1">{totalQuantite.toLocaleString()}</p>
            </div>
            <div className="bg-[#F1F8E9] rounded-xl p-4">
              <p className="text-[#4E4E4E] text-xs">Actions de tri</p>
              <p className="text-[#2E7D32] text-2xl font-bold mt-1">{filteredData.length}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {filteredData.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center">
              <Package size={64} className="text-[#C8E6C9] mx-auto mb-4" />
              <p className="text-[#4E4E4E] font-medium">Aucun historique</p>
              <p className="text-[#4E4E4E] text-sm mt-2">
                Aucune donnée pour la période sélectionnée
              </p>
            </div>
          ) : (
            filteredData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#C8E6C9]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center flex-shrink-0">
                      <Package size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#1B5E20] font-medium">{item.action}</h4>
                      <p className="text-[#4E4E4E] text-sm mt-1">{item.zone}</p>
                      <p className="text-[#4E4E4E] text-xs mt-1">{item.dateAction}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[#2E7D32] font-bold text-lg">{item.quantite}</p>
                    <p className="text-[#4E4E4E] text-xs">unités</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <GreenButton fullWidth variant="outlined" onClick={handleExportPDF}>
          <span className="flex items-center justify-center gap-2">
            <Download size={20} />
            Exporter en PDF
          </span>
        </GreenButton>
      </div>

      <BottomNav role="agriculteur" />
    </div>
  );
}
