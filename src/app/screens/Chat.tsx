import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Send, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Message {
  id: number;
  sender: 'me' | 'admin';
  text: string;
  time: string;
}

export default function Chat() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'me', text: 'Bonjour, j\'ai une question sur ma machine', time: '10:25' },
    { id: 2, sender: 'admin', text: 'Bonjour! Je suis là pour vous aider. Quelle est votre question?', time: '10:26' },
    { id: 3, sender: 'me', text: 'Comment puis-je ajouter une nouvelle machine?', time: '10:28' },
    { id: 4, sender: 'admin', text: 'Vous pouvez l\'ajouter via la page "Ajouter machine" en scannant le QR code ou en saisissant manuellement l\'ID.', time: '10:29' },
  ]);

  const handleSend = () => {
    if (!messageText.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      sender: 'me',
      text: messageText,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setMessageText('');

    // Simuler une réponse de l'admin
    setTimeout(() => {
      const adminResponse: Message = {
        id: messages.length + 2,
        sender: 'admin',
        text: 'J\'ai bien reçu votre message. Je vais traiter votre demande.',
        time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, adminResponse]);
    }, 1500);
  };

  const adminName = user?.role === 'admin'
    ? (user.role === 'agriculteur' ? 'Agriculteur' : 'Technicien')
    : 'Administrateur';

  return (
    <div className="h-screen bg-[#F1F8E9] flex flex-col">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-white">
            <ArrowLeft size={24} />
          </button>
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold">{adminName}</h2>
            <p className="text-white/80 text-xs">En ligne</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                msg.sender === 'me'
                  ? 'bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] text-white rounded-br-sm'
                  : 'bg-white text-[#1B5E20] rounded-bl-sm border border-[#C8E6C9]'
              }`}
            >
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-white/70' : 'text-[#4E4E4E]'}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border-t-2 border-[#C8E6C9] p-4">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Tapez votre message..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 h-12 px-4 rounded-xl bg-[#F1F8E9] border-2 border-[#C8E6C9] text-[#1B5E20] placeholder:text-[#4E4E4E]/50 focus:border-[#2E7D32] focus:outline-none"
          />
          <button
            onClick={handleSend}
            disabled={!messageText.trim()}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2E7D32] to-[#4CAF50] flex items-center justify-center hover:shadow-lg transition-all disabled:opacity-50"
          >
            <Send size={20} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
