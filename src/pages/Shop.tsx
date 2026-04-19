import { motion } from 'motion/react';
import { ShoppingCart, Star, Zap, Award, Coins } from 'lucide-react';
import { cn } from '../lib/utils';

import { useConfig } from '../context/ConfigContext';

const ICON_MAP = {
  star: <Star size={24} />,
  award: <Award size={24} />,
  zap: <Zap size={24} />,
};

export default function Shop() {
  const { config } = useConfig();
  const packages = config.shopPackages || [];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase mb-6"
          >
            CỬA HÀNG <span className="text-brand-primary">AEROMC</span>
          </motion.h1>
          <p className="text-text-dim max-w-2xl mx-auto font-medium">
            Hỗ trợ máy chủ và nhận những đặc quyền hấp dẫn cùng vật phẩm độc quyền. Mọi giao dịch đều được đảm bảo an toàn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg: any, idx: number) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-[3rem] flex flex-col relative overflow-hidden group"
            >
              <div className={cn("absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br opacity-10 blur-2xl", pkg.color)} />
              
              <div className={cn("w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white mb-6 shadow-lg", pkg.color)}>
                {ICON_MAP[pkg.icon as keyof typeof ICON_MAP] || <Star size={24} />}
              </div>

              <h3 className="text-2xl font-black text-white mb-2 uppercase">{pkg.name}</h3>
              <p className="text-3xl font-black text-brand-primary mb-8">{pkg.price}</p>

              <ul className="space-y-4 mb-10 flex-1">
                {pkg.features.map((f: any, i: number) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-text-dim">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={cn(
                "w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all",
                "bg-brand-primary text-black hover:scale-[1.02] shadow-lg shadow-brand-primary/20"
              )}>
                Mua Ngay
              </button>
            </motion.div>
          ))}
        </div>

        {/* Extra currency section */}
        <div className="glass p-12 rounded-[4rem] text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="p-3 rounded-2xl bg-yellow-400/10 text-yellow-500">
                <Coins size={24} />
              </div>
              <h2 className="text-3xl font-black text-white uppercase">Nạp Coins</h2>
            </div>
            <p className="text-text-dim max-w-xl font-medium">
              Bạn cần mua vật phẩm trong game? Nạp Coins ngay để giao dịch tại hệ thống NPC của máy chủ. Hỗ trợ thẻ cào, Momo và chuyển khoản ngân hàng.
            </p>
          </div>
          <button className="whitespace-nowrap px-12 py-5 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:scale-105 transition-all">
            Nạp Tiền Ngay
          </button>
        </div>
      </div>
    </div>
  );
}
