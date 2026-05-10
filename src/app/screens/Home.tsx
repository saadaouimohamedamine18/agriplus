import { useNavigate } from 'react-router';
import { Leaf, Users, Target, Zap } from 'lucide-react';
import GreenButton from '../components/GreenButton';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: 'Tri en temps réel',
      description: 'Surveillance et tri automatique de vos produits agricoles'
    },
    {
      icon: Target,
      title: 'Précision IoT',
      description: 'Technologie de capteurs avancée pour un tri optimal'
    },
    {
      icon: Users,
      title: 'Gestion d\'équipe',
      description: 'Coordonnez facilement vos techniciens et opérations'
    }
  ];

  const team = [
    {
      name: 'Dina Saoudi',
      role: 'Étudiante en 4ème année IoT',
      avatar: 'DS'
    },
    {
      name: 'Amine Saadaoui',
      role: 'Étudiant en 4ème année IoT',
      avatar: 'AS'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F1F8E9]">
      <div className="bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] px-6 pt-16 pb-24 rounded-b-[3rem]">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm mb-4">
            <Leaf size={40} className="text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-white text-4xl font-bold">AgriPlus</h1>
          <p className="text-white/90 text-lg mt-2">Tri agricole intelligent</p>
        </div>
      </div>

      <div className="px-6 -mt-16 pb-12 space-y-8">
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#C8E6C9]">
          <h2 className="text-[#1B5E20] text-2xl font-bold mb-3">À propos</h2>
          <p className="text-[#4E4E4E] leading-relaxed">
            AgriPlus est une solution innovante de gestion de machines de tri agricole.
            Triez efficacement vos produits selon leur taille en temps réel.
          </p>
        </div>

        <div className="space-y-3">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div key={idx} className="bg-white rounded-2xl p-5 shadow-sm border border-[#C8E6C9]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-[#1B5E20] font-bold mb-1">{feature.title}</h3>
                    <p className="text-[#4E4E4E] text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#C8E6C9]">
          <h2 className="text-[#1B5E20] text-2xl font-bold mb-6">Notre Équipe</h2>
          <div className="space-y-4">
            {team.map((member, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 bg-[#F1F8E9] rounded-2xl">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">{member.avatar}</span>
                </div>
                <div>
                  <h3 className="text-[#1B5E20] font-bold">{member.name}</h3>
                  <p className="text-[#4E4E4E] text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-4">
          <GreenButton fullWidth onClick={() => navigate('/login')}>
            Commencer
          </GreenButton>
        </div>
      </div>
    </div>
  );
}
