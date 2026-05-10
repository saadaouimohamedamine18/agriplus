import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, Settings, Bell, Users } from 'lucide-react';
import GreenButton from '../components/GreenButton';

const slides = [
  {
    icon: Settings,
    title: 'Surveillez vos machines en temps réel',
    description: 'Accédez instantanément au statut des machines, données produits et métriques de tri.',
    color: 'from-[#2E7D32] to-[#4CAF50]',
  },
  {
    icon: Bell,
    title: 'Recevez des notifications instantanées',
    description: 'Restez informé des opérations de tri et des alertes système en temps réel.',
    color: 'from-[#4CAF50] to-[#81C784]',
  },
  {
    icon: Users,
    title: 'Gérez votre équipe et machines',
    description: 'Gérez les réclamations, affectez des techniciens et surveillez vos opérations.',
    color: 'from-[#81C784] to-[#4CAF50]',
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate('/login');
    }
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <div className="h-screen w-full bg-[#F1F8E9] flex flex-col">
      <div className={`flex-1 bg-gradient-to-br ${slide.color} flex items-center justify-center p-8`}>
        <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
          <Icon size={64} className="text-white" strokeWidth={1.5} />
        </div>
      </div>

      <div className="bg-white rounded-t-3xl p-8 pb-12 space-y-6">
        <div className="space-y-3">
          <h2 className="text-[#1B5E20] text-2xl font-bold text-center">{slide.title}</h2>
          <p className="text-[#4E4E4E] text-center text-base">{slide.description}</p>
        </div>

        <div className="flex justify-center gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-8 bg-[#2E7D32]' : 'w-2 bg-[#C8E6C9]'
              }`}
            />
          ))}
        </div>

        <GreenButton fullWidth onClick={handleNext}>
          <span className="flex items-center justify-center gap-2">
            {currentSlide === slides.length - 1 ? 'Commencer' : 'Suivant'}
            <ChevronRight size={20} />
          </span>
        </GreenButton>

        {currentSlide < slides.length - 1 && (
          <button
            onClick={() => navigate('/login')}
            className="w-full text-[#4E4E4E] text-sm py-2"
          >
            Passer
          </button>
        )}
      </div>
    </div>
  );
}
