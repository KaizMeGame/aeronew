import { motion } from 'motion/react';
import { Server, Users, Zap, Shield, Globe, RefreshCcw } from 'lucide-react';
import { useServerStatus } from '../hooks/useServerStatus';
import { cn } from '../lib/utils';
import { useConfig } from '../context/ConfigContext';

export default function ServerStatus() {
  const { config } = useConfig();
  const { status, loading } = useServerStatus(config.serverIp || 'play.aeromc.net');

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[10px] font-black text-brand-primary uppercase tracking-[3px] mb-2 block">Real-time Data</span>
          <h2 className="font-display font-black text-4xl md:text-5xl text-white uppercase tracking-tighter">
            TRẠNG THÁI <span className="text-brand-primary">MÁY CHỦ</span>
          </h2>
        </div>
        <div className="flex items-center gap-4 text-text-dim text-xs font-bold uppercase tracking-widest">
          <RefreshCcw size={14} className={cn(loading && "animate-spin")} />
          {loading ? "Đang cập nhật..." : "Cập nhật tự động (60s)"}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Status Board */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-8 glass p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group"
        >
          {/* Background Glow */}
          <div className={cn(
            "absolute -top-24 -right-24 w-64 h-64 blur-[100px] transition-colors duration-1000",
            status?.online ? "bg-emerald-500/20" : "bg-red-500/20"
          )} />

          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden glass border-white/10 flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-500 shadow-2xl">
                {status?.icon ? (
                  <img src={status.icon} alt="Server Icon" className="w-full h-full object-cover rounded-2xl" referrerPolicy="no-referrer" />
                ) : (
                  <Server className="w-12 h-12 text-brand-primary/40" />
                )}
              </div>
              <div className={cn(
                "absolute -bottom-2 -right-2 w-8 h-8 rounded-full border-4 border-bg-dark flex items-center justify-center shadow-lg",
                status?.online ? "bg-emerald-500" : "bg-red-500"
              )}>
                {status?.online && <div className="w-2 h-2 bg-white rounded-full animate-ping" />}
              </div>
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
                  {status?.hostname || 'PLAY.AEROMC.NET'}
                </h3>
                <span className={cn(
                  "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                  status?.online ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                )}>
                  {status?.online ? "ĐANG MỞ" : "BẢO TRÌ/OFFLINE"}
                </span>
              </div>

              <div className="space-y-2 mb-8">
                {status?.motd.map((line, idx) => (
                  <p key={idx} className="text-text-dim text-lg font-medium leading-relaxed italic">
                    "{line}"
                  </p>
                )) || <p className="text-text-dim italic text-lg opacity-50">Không lấy được thông tin MOTD...</p>}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatusMiniCard icon={<Users size={16} />} label="Người Chơi" value={`${status?.players.online || 0} / ${status?.players.max || 0}`} />
                <StatusMiniCard icon={<Globe size={16} />} label="Phiên Bản" value={status?.version || 'N/A'} />
                <StatusMiniCard icon={<Zap size={16} />} label="Độ Trễ" value="~25ms" />
                <StatusMiniCard icon={<Shield size={16} />} label="Uptime" value="99.9%" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Side Progress / Details */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="glass p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center">
            <p className="text-xs font-bold text-text-dim uppercase tracking-widest mb-6">Sức chứa máy chủ</p>
            <div className="relative w-32 h-32 flex items-center justify-center mb-6">
              <svg className="w-full h-full rotate-[-90deg]">
                <circle
                  cx="64" cy="64" r="58"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-white/5"
                />
                <motion.circle
                  cx="64" cy="64" r="58"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray="364.4"
                  initial={{ strokeDashoffset: 364.4 }}
                  animate={{ 
                    strokeDashoffset: 364.4 - (364.4 * Math.min(1, (status?.players.online || 0) / (status?.players.max || 1))) 
                  }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="text-brand-primary"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-3xl font-black text-white leading-none">
                  {Math.round(((status?.players.online || 0) / (status?.players.max || 1)) * 100)}%
                 </span>
              </div>
            </div>
            <p className="text-sm text-text-dim font-medium">
              Máy chủ hiện đang hoạt động ổn định.
            </p>
          </div>

          <div className="glass p-8 rounded-[2.5rem] bg-brand-primary/5 border-brand-primary/20">
            <h4 className="text-white font-black text-sm uppercase mb-4 tracking-widest flex items-center gap-2">
              <Shield size={16} className="text-brand-primary" /> Thông tin kết nối
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-text-dim border-b border-white/5 pb-2">
                <span>Vùng</span>
                <span className="text-white">Việt Nam / Asia</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-text-dim border-b border-white/5 pb-2">
                <span>E-Sports</span>
                <span className="text-white">Hỗ trợ 1.8.x - 1.20.x</span>
              </div>
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-text-dim">
                <span>Proxy</span>
                <span className="text-brand-primary">Bungee/Velocity</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatusMiniCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="bg-white/5 p-4 rounded-2xl border border-white/5 group-hover:bg-white/10 transition-colors">
      <div className="text-brand-primary mb-2 opacity-60 group-hover:opacity-100 transition-opacity">
        {icon}
      </div>
      <p className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-1">{label}</p>
      <p className="text-sm font-bold text-white truncate">{value}</p>
    </div>
  );
}
