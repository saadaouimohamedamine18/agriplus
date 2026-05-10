import { useState } from 'react';
import { useNavigate } from 'react-router';
import { QrCode, Check, Hash } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import InputField from '../../components/InputField';
import GreenButton from '../../components/GreenButton';

export default function AddMachine() {
  const navigate = useNavigate();
  const [method, setMethod] = useState<'qr' | 'manual'>('qr');
  const [machineId, setMachineId] = useState('');
  const [machineRef, setMachineRef] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [scanning, setScanning] = useState(false);

  const handleScanQR = () => {
    setScanning(true);
    // Simuler le scan QR code
    setTimeout(() => {
      setMachineId('MCH-2024-' + Math.random().toString(36).substring(2, 8).toUpperCase());
      setMachineRef('REF-' + Math.random().toString(36).substring(2, 6).toUpperCase());
      setScanning(false);
    }, 2000);
  };

  const handleAddMachine = () => {
    if (!machineId && !machineRef) {
      return;
    }

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/agriculteur/machine');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <h1 className="text-white text-2xl font-bold">Ajouter une Machine</h1>
      </div>

      <div className="px-6 py-6 space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
          <h3 className="text-[#1B5E20] font-bold mb-4">Méthode d'ajout</h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setMethod('qr')}
              className={`p-4 rounded-xl border-2 transition-all ${
                method === 'qr'
                  ? 'border-[#2E7D32] bg-[#F1F8E9]'
                  : 'border-[#C8E6C9] hover:border-[#2E7D32]'
              }`}
            >
              <QrCode size={32} className={method === 'qr' ? 'text-[#2E7D32]' : 'text-[#4E4E4E]'} />
              <p className={`text-sm font-medium mt-2 ${method === 'qr' ? 'text-[#2E7D32]' : 'text-[#4E4E4E]'}`}>
                Scanner QR Code
              </p>
            </button>
            <button
              onClick={() => setMethod('manual')}
              className={`p-4 rounded-xl border-2 transition-all ${
                method === 'manual'
                  ? 'border-[#2E7D32] bg-[#F1F8E9]'
                  : 'border-[#C8E6C9] hover:border-[#2E7D32]'
              }`}
            >
              <Hash size={32} className={method === 'manual' ? 'text-[#2E7D32]' : 'text-[#4E4E4E]'} />
              <p className={`text-sm font-medium mt-2 ${method === 'manual' ? 'text-[#2E7D32]' : 'text-[#4E4E4E]'}`}>
                Saisie manuelle
              </p>
            </button>
          </div>
        </div>

        {method === 'qr' && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
            <h3 className="text-[#1B5E20] font-bold">Scanner le QR Code</h3>

            <div className="aspect-square bg-gradient-to-br from-[#F1F8E9] to-white rounded-2xl flex items-center justify-center border-4 border-dashed border-[#C8E6C9] relative overflow-hidden">
              {scanning ? (
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                  <div className="space-y-4 text-center">
                    <div className="w-16 h-16 border-4 border-[#4CAF50] border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-white">Scan en cours...</p>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <QrCode size={64} className="text-[#C8E6C9] mx-auto mb-4" />
                  <p className="text-[#4E4E4E] text-sm">Placez le QR code dans le cadre</p>
                </div>
              )}
            </div>

            {machineId && (
              <div className="bg-[#F1F8E9] rounded-xl p-4 space-y-2">
                <div>
                  <p className="text-[#4E4E4E] text-xs">ID Machine détecté</p>
                  <p className="text-[#2E7D32] font-bold">{machineId}</p>
                </div>
                <div>
                  <p className="text-[#4E4E4E] text-xs">Référence</p>
                  <p className="text-[#2E7D32] font-bold">{machineRef}</p>
                </div>
              </div>
            )}

            <GreenButton fullWidth onClick={handleScanQR} disabled={scanning}>
              {scanning ? 'Scan en cours...' : machineId ? 'Re-scanner' : 'Démarrer le scan'}
            </GreenButton>
          </div>
        )}

        {method === 'manual' && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9] space-y-4">
            <h3 className="text-[#1B5E20] font-bold">Saisie manuelle</h3>

            <InputField
              label="ID de la machine"
              placeholder="MCH-2024-XXXXX"
              value={machineId}
              onChange={(e) => setMachineId(e.target.value)}
            />

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#C8E6C9]"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-2 bg-white text-[#4E4E4E]">ou</span>
              </div>
            </div>

            <InputField
              label="Référence de la machine"
              placeholder="REF-XXXX"
              value={machineRef}
              onChange={(e) => setMachineRef(e.target.value)}
            />

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <p className="text-blue-800 text-sm">
                💡 Vous pouvez trouver l'ID ou la référence sur l'étiquette de votre machine
              </p>
            </div>
          </div>
        )}

        <GreenButton
          fullWidth
          onClick={handleAddMachine}
          disabled={!machineId && !machineRef}
        >
          Ajouter la machine
        </GreenButton>

        <button
          onClick={() => navigate('/agriculteur/machine')}
          className="w-full text-[#4E4E4E] text-sm py-2 hover:text-[#2E7D32]"
        >
          Annuler
        </button>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] mx-auto flex items-center justify-center mb-4">
              <Check size={40} className="text-white" />
            </div>
            <h3 className="text-[#1B5E20] text-xl font-bold">Machine ajoutée!</h3>
            <p className="text-[#4E4E4E] mt-2">La machine a été ajoutée avec succès</p>
          </div>
        </div>
      )}

      <BottomNav role="agriculteur" />
    </div>
  );
}
