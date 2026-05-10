import { useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import BottomNav from '../../components/BottomNav';
import GreenButton from '../../components/GreenButton';

interface Notification {
  id: number;
  titre: string;
  contenu: string;
  dateEnvoi: string;
  unread: boolean;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      titre: 'Machine #2 - Fin de tri',
      contenu: 'La machine #2 a terminé le tri de 450 pommes Golden',
      dateEnvoi: '2026-05-09 14:30',
      unread: true,
    },
    {
      id: 2,
      titre: 'Nouveau type détecté',
      contenu: 'L\'IA a détecté un nouveau type de produit: Pomme Granny',
      dateEnvoi: '2026-05-09 13:15',
      unread: true,
    },
    {
      id: 3,
      titre: 'Réclamation #45 résolue',
      contenu: 'Le technicien Jean Martin a résolu votre réclamation',
      dateEnvoi: '2026-05-09 11:00',
      unread: false,
    },
    {
      id: 4,
      titre: 'Maintenance programmée',
      contenu: 'La machine #1 nécessite une maintenance dans 3 jours',
      dateEnvoi: '2026-05-09 09:00',
      unread: false,
    },
    {
      id: 5,
      titre: 'Rapport quotidien',
      contenu: 'Votre rapport de tri quotidien est disponible',
      dateEnvoi: '2026-05-08 18:00',
      unread: false,
    },
  ]);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-[#F1F8E9] pb-20">
      <div className="bg-gradient-to-r from-[#2E7D32] to-[#4CAF50] px-6 pt-12 pb-6 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-2xl font-bold">Notifications</h1>
            {unreadCount > 0 && (
              <p className="text-white/80 text-sm mt-1">{unreadCount} non lues</p>
            )}
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="text-white text-sm bg-white/20 px-4 py-2 rounded-lg hover:bg-white/30 transition-all"
            >
              Marquer tout lu
            </button>
          )}
        </div>
      </div>

      <div className="px-6 py-6 space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center">
            <BellOff size={64} className="text-[#C8E6C9] mx-auto mb-4" />
            <p className="text-[#4E4E4E] font-medium">Aucune notification</p>
            <p className="text-[#4E4E4E] text-sm mt-2">
              Vous recevrez ici toutes vos notifications
            </p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`rounded-2xl p-4 shadow-sm border transition-all ${
                notif.unread
                  ? 'bg-[#F1F8E9] border-[#2E7D32]'
                  : 'bg-white border-[#C8E6C9]'
              }`}
            >
              <div className="flex gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  notif.unread ? 'bg-[#2E7D32]' : 'bg-[#C8E6C9]'
                }`}>
                  <Bell size={20} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[#1B5E20] font-medium">{notif.titre}</h3>
                  <p className="text-[#4E4E4E] text-sm mt-1">{notif.contenu}</p>
                  <p className="text-[#4E4E4E] text-xs mt-2">{notif.dateEnvoi}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav role="agriculteur" />
    </div>
  );
}
