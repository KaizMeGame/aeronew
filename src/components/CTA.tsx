import { motion } from 'motion/react';
import { MessageCircle, ShoppingBag } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[3rem] glass p-12 text-center">
        <div className="relative z-10">
          <h2 className="font-display font-black text-4xl md:text-5xl text-white mb-6 uppercase tracking-tighter">
            HÃY BẮT ĐẦU <span className="text-glow text-brand-primary">HÀNH TRÌNH</span> CỦA BẠN
          </h2>
          <p className="text-text-dim text-lg mb-10 max-w-2xl mx-auto font-medium">
            Hàng ngàn người chơi đang chờ đợi bạn tại AeroMC. Tham gia Discord để nhận code quà tặng tân thủ ngay hôm nay!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-10 py-5 bg-brand-primary hover:bg-[#00c2ee] text-black rounded-2xl font-black shadow-lg shadow-brand-primary/20 transition-all uppercase"
            >
              <MessageCircle size={20} /> Tham Gia Discord
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-10 py-5 glass hover:bg-white/10 text-white rounded-2xl font-black transition-all uppercase"
            >
              <ShoppingBag size={20} /> Ghé Thăm Cửa Hàng
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}

