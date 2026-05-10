import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Camera, Leaf } from 'lucide-react';
import InputField from '../components/InputField';
import GreenButton from '../components/GreenButton';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    password: '',
    confirmPassword: '',
    adresse: '',
    region: '',
  });
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleRegister = () => {
    setError('');

    // Validation
    if (!formData.nom || !formData.prenom || !formData.email || !formData.password) {
      setError('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    // Créer le compte agriculteur
    register({ ...formData, role: 'agriculteur' });
    navigate('/agriculteur');
  };

  const handleGoogleRegister = () => {
    // Simuler l'inscription Google
    register({
      email: 'agriculteur@gmail.com',
      nom: 'Google',
      prenom: 'User',
      role: 'agriculteur',
    });
    navigate('/agriculteur');
  };

  return (
    <div className="min-h-screen w-full bg-[#F1F8E9] p-6 pb-20">
      <div className="w-full max-w-md mx-auto space-y-6">
        <div className="flex flex-col items-center pt-8">
          <div className="w-16 h-16 bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] rounded-2xl flex items-center justify-center">
            <Leaf size={32} className="text-white" />
          </div>
          <h1 className="text-[#1B5E20] text-2xl font-bold mt-4">Créer un compte</h1>
          <p className="text-[#4E4E4E] text-sm mt-1">Inscrivez-vous comme agriculteur</p>
        </div>

        <div className="bg-white rounded-2xl p-6 space-y-4 shadow-sm">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-[#F1F8E9] flex items-center justify-center">
                <Camera size={32} className="text-[#4E4E4E]" />
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#2E7D32] flex items-center justify-center">
                <Camera size={16} className="text-white" />
              </button>
            </div>
            <p className="text-[#4E4E4E] text-xs mt-2">Ajouter une photo de profil</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Prénom *"
              placeholder="Jean"
              value={formData.prenom}
              onChange={(e) => handleChange('prenom', e.target.value)}
            />
            <InputField
              label="Nom *"
              placeholder="Dupont"
              value={formData.nom}
              onChange={(e) => handleChange('nom', e.target.value)}
            />
          </div>

          <InputField
            label="Email *"
            type="email"
            placeholder="votre@email.com"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />

          <InputField
            label="Téléphone"
            type="tel"
            placeholder="+33 6 12 34 56 78"
            value={formData.telephone}
            onChange={(e) => handleChange('telephone', e.target.value)}
          />

          <InputField
            label="Mot de passe *"
            type="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
          />

          <InputField
            label="Confirmer mot de passe *"
            type="password"
            placeholder="••••••••"
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
          />

          <InputField
            label="Adresse"
            placeholder="123 Rue de la Ferme"
            value={formData.adresse}
            onChange={(e) => handleChange('adresse', e.target.value)}
          />

          <InputField
            label="Région"
            placeholder="Provence-Alpes-Côte d'Azur"
            value={formData.region}
            onChange={(e) => handleChange('region', e.target.value)}
          />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <GreenButton fullWidth onClick={handleRegister}>
            S'inscrire
          </GreenButton>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#C8E6C9]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-[#4E4E4E]">Ou s'inscrire avec</span>
            </div>
          </div>

          <button
            onClick={handleGoogleRegister}
            className="w-full h-[52px] flex items-center justify-center gap-3 rounded-xl border-2 border-[#C8E6C9] hover:border-[#2E7D32] hover:bg-[#F1F8E9] transition-all"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-[#1B5E20] font-medium">Google</span>
          </button>
        </div>

        <p className="text-center text-[#4E4E4E] text-sm">
          Vous avez déjà un compte ?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-[#2E7D32] font-medium hover:underline"
          >
            Se connecter
          </button>
        </p>
      </div>
    </div>
  );
}
