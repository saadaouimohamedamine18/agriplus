import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Leaf } from 'lucide-react';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/home');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex flex-col items-center justify-center p-8">
      <div className="animate-bounce">
        <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
          <Leaf size={48} className="text-white" strokeWidth={2.5} />
        </div>
      </div>
      <h1 className="text-white text-3xl font-bold mt-8 text-center">AgriPlus</h1>
      <p className="text-white/90 text-center mt-3 text-lg">Tri agricole intelligent</p>
      <div className="mt-12 flex gap-2">
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '0ms' }} />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '200ms' }} />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '400ms' }} />
      </div>
    </div>
  );
}
