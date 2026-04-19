import { motion } from 'motion/react';
import { Copy, Users, Globe, ChevronRight, Loader2 } from 'lucide-react';
import { ReactNode, useState } from 'react';
import { cn } from '../lib/utils';
import { useServerStatus } from '../hooks/useServerStatus';
import { useConfig } from '../context/ConfigContext';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { config } = useConfig();
  const IP = config.serverIp || "PLAY.AEROMC.NET";
  const { status, loading } = useServerStatus(IP.toLowerCase());

  const copyIp = () => {
    navigator.clipboard.writeText(IP);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden min-h-screen flex flex-col items-center justify-center">
      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <div className="status-badge glass px-4 py-2 rounded-full text-[12px] font-bold text-brand-primary mb-6 flex items-center gap-2">
            {loading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <div className={cn(
                "w-2 h-2 rounded-full shadow-[0_0_10px_currentColor]",
                status?.online ? "bg-[#00ff88] text-[#00ff88]" : "bg-red-500 text-red-500"
              )} />
            )}
            {loading ? "ĐANG TẢI..." : 
              status?.online 
                ? `${status.players.online.toLocaleString()} NGƯỜI CHƠI TRỰC TUYẾN` 
                : "MÁY CHỦ OFFLINE"}
          </div>
          
          <h1 className="font-display font-black text-6xl md:text-[84px] leading-none mb-4 uppercase tracking-[-2px]">
            {config.heroTitle}
          </h1>
          
          <p className="text-text-dim max-w-[500px] mx-auto mb-10 leading-relaxed font-medium">
            {config.heroDescription}
          </p>

          <div className="ip-box bg-white/5 border border-white/10 p-2 rounded-xl flex items-center w-full max-w-[400px] mb-12">
            <div className="flex-1 text-left pl-4 font-mono text-lg text-brand-primary font-bold">
              {IP}
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={copyIp}
              className={cn(
                "px-6 py-3 rounded-lg font-extrabold text-sm transition-all duration-300",
                copied ? "bg-emerald-500 text-white" : "bg-brand-primary text-black"
              )}
            >
              {copied ? "ĐÃ SAO CHÉP!" : "SAO CHÉP IP"}
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          <StatCard 
            icon={<Users className="text-brand-primary" />} 
            label="Người Chơi" 
            value={loading ? "..." : (status?.players.online.toLocaleString() || "0")} 
          />
          <StatCard 
            icon={<Globe className="text-cyan-400" />} 
            label="Phiên Bản" 
            value={loading ? "..." : (status?.version || "1.8 - 1.20")} 
          />
          <StatCard 
            icon={<ChevronRight className="text-blue-400" />} 
            label="Độ Trễ" 
            value="Cực Thấp" 
            className="hidden md:flex" 
          />
        </div>
      </div>
    </section>
  );
}



function StatCard({ icon, label, value, className }: { icon: ReactNode, label: string, value: string, className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn("glass p-4 rounded-2xl flex items-center gap-4 text-left", className)}
    >
      <div className="p-3 rounded-xl bg-white/5">
        {icon}
      </div>
      <div>
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</p>
        <p className="text-xl font-bold text-white font-display uppercase">{value}</p>
      </div>
    </motion.div>
  );
}
