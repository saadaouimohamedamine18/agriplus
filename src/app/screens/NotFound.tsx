import { useNavigate } from 'react-router';
import { Home, AlertCircle } from 'lucide-react';
import GreenButton from '../components/GreenButton';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-[#F1F8E9] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] mx-auto flex items-center justify-center">
          <AlertCircle size={48} className="text-white" />
        </div>

        <div>
          <h1 className="text-[#1B5E20] text-6xl font-bold">404</h1>
          <h2 className="text-[#1B5E20] text-2xl font-bold mt-2">Page non trouvée</h2>
          <p className="text-[#4E4E4E] mt-3">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>
        </div>

        <div className="space-y-3">
          <GreenButton fullWidth onClick={() => navigate('/home')}>
            <span className="flex items-center justify-center gap-2">
              <Home size={20} />
              Retour à l'accueil
            </span>
          </GreenButton>

          <button
            onClick={() => navigate(-1)}
            className="w-full text-[#2E7D32] text-sm hover:underline"
          >
            Retour à la page précédente
          </button>
        </div>
      </div>
    </div>
  );
}
