import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X } from 'lucide-react';

interface Notification {
  id: number;
  message: string;
}

const LIVE_EVENTS = [
  "Người chơi SkyKing vừa mua hạng MVP!",
  "Sự kiện Bedwars bắt đầu sau 5 phút nữa.",
  "Chào mừng 1,500 người chơi đang trực tuyến!",
  "Admin đã cập nhật Wiki phần 'Bắt đầu khởi nghiệp'.",
];

export default function LiveNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = LIVE_EVENTS[Math.floor(Math.random() * LIVE_EVENTS.length)];
      const id = Date.now();
      
      setNotifications(prev => [...prev, { id, message: randomMsg }]);
      
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-32 left-6 z-[60] flex flex-col gap-3 max-w-[300px]">
      <AnimatePresence>
        {notifications.map((n) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass-dark p-4 rounded-2xl border border-brand-primary/20 flex items-start gap-3 shadow-2xl"
          >
            <div className="p-2 rounded-xl bg-brand-primary/10 text-brand-primary">
              <Bell size={16} />
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase text-brand-primary tracking-widest mb-1">Thông báo trực tiếp</p>
              <p className="text-xs text-white leading-tight font-medium">{n.message}</p>
            </div>
            <button 
              onClick={() => setNotifications(prev => prev.filter(item => item.id !== n.id))}
              className="text-text-dim hover:text-white"
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
