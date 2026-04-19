import { motion } from 'motion/react';
import { Hammer, HardHat, AlertTriangle, MessageSquare } from 'lucide-react';

interface Props {
  message: string;
  onAdminClick: () => void;
}

export default function Maintenance({ message, onAdminClick }: Props) {
  return (
    <div className="fixed inset-0 z-[200] bg-[#050b18] flex items-center justify-center p-6 text-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-primary/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl relative z-10"
      >
        <div className="w-24 h-24 bg-brand-primary/10 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-brand-primary/20">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Hammer className="text-brand-primary" size={48} />
          </motion.div>
        </div>

        <h1 className="text-4xl md:text-6xl font-black text-white uppercase mb-6 tracking-tighter">
          ĐANG <span className="text-brand-primary">BẢO TRÌ</span>
        </h1>

        <div className="glass p-8 rounded-[3rem] border-red-500/20 mb-10">
          <div className="flex items-center gap-3 justify-center mb-4 text-red-400 font-black uppercase text-xs tracking-widest">
            <AlertTriangle size={16} />
            Hệ thống đang được nâng cấp
          </div>
          <p className="text-xl text-text-dim font-medium leading-relaxed">
            {message}
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a 
            href="https://discord.gg/aeromc" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-8 py-4 glass rounded-2xl text-white font-bold hover:bg-white/5 transition-all w-full md:w-auto justify-center"
          >
            <MessageSquare size={20} /> Tham gia Discord
          </a>
          <button 
            onClick={onAdminClick}
            className="px-8 py-4 bg-brand-primary text-black rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all w-full md:w-auto"
          >
            Kiểm tra trạng thái
          </button>
        </div>

        <p className="mt-12 text-[10px] text-text-dim uppercase font-black tracking-widest">
          AeroMC Network &copy; 2026 - Toàn quyền sở hữu
        </p>
      </motion.div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
    </div>
  );
}
