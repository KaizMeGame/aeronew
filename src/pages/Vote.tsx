import { motion } from 'motion/react';
import { Vote as VoteIcon, Gift, Calendar, TrendingUp, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

const VOTE_SITES = [
  { id: 1, name: "VietMine List", url: "#", rewards: "2,000 Coins + 1 Vote Key", votes: "482" },
  { id: 2, name: "MC-Servers.org", url: "#", rewards: "1,500 Coins + 5 Kim Cương", votes: "315" },
  { id: 3, name: "TopG Network", url: "#", rewards: "2,500 Coins + Danh hiệu 'Voter'", votes: "290" },
  { id: 4, name: "Minecraft-MP", url: "#", rewards: "Crate Key Đặc Biệt", votes: "120" }
];

export default function Vote() {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-brand-primary/10 text-brand-primary rounded-3xl flex items-center justify-center mx-auto mb-6"
          >
            <VoteIcon size={32} />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black uppercase mb-6">BÌNH CHỌN <span className="text-brand-primary">NHẬN QUÀ</span></h1>
          <p className="text-text-dim max-w-2xl mx-auto font-medium">
            Hãy bình chọn cho máy chủ mỗi ngày để giúp AeroMC phát triển hơn và nhận lại những phần quà cực kỳ giá trị trong game.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          <div className="lg:col-span-2 space-y-6">
            {VOTE_SITES.map((site, idx) => (
              <motion.div
                key={site.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 hover:border-brand-primary/30 transition-all group"
              >
                <div className="flex items-center gap-6 text-center md:text-left flex-col md:flex-row">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-brand-primary text-xl font-black">
                    #{idx + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white uppercase leading-none mb-2">{site.name}</h3>
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                       <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase rounded-full">
                        Phần quà: {site.rewards}
                      </span>
                      <span className="text-[10px] text-text-dim uppercase font-black tracking-widest flex items-center gap-1">
                        <TrendingUp size={12} /> {site.votes} Lượt vote tháng này
                      </span>
                    </div>
                  </div>
                </div>
                <button className="px-10 py-4 bg-brand-primary text-black rounded-xl font-black uppercase text-sm hover:scale-105 transition-all w-full md:w-auto shadow-lg shadow-brand-primary/20">
                  Bình Chọn
                </button>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="glass p-8 rounded-[2.5rem] bg-brand-primary/5 border border-brand-primary/20 h-full">
              <div className="flex items-center gap-3 mb-8">
                <Gift className="text-brand-primary" size={24} />
                <h3 className="text-xl font-black text-white uppercase">Phần thưởng Top Vote</h3>
              </div>
              
              <div className="space-y-6">
                <RewardTier tier="Top 1" reward="500,000 Coins + MVP Rank" active />
                <RewardTier tier="Top 2" reward="300,000 Coins + VIP Rank" />
                <RewardTier tier="Top 3" reward="100,000 Coins + 10 Lootbox" />
              </div>

              <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3 mb-2">
                  <Calendar className="text-brand-primary" size={20} />
                  <p className="text-xs font-black text-white uppercase">Thời gian chốt giải</p>
                </div>
                <p className="text-sm text-text-dim font-medium leading-relaxed">
                  Bảng xếp hạng sẽ được reset vào ngày 1 hàng tháng. Giải thưởng sẽ được gửi trực tiếp qua hòm thư (/mailbox).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RewardTier({ tier, reward, active }: { tier: string, reward: string, active?: boolean }) {
  return (
    <div className={cn(
      "p-4 rounded-2xl border transition-all",
      active ? "bg-brand-primary/10 border-brand-primary/30" : "bg-white/5 border-white/5"
    )}>
      <p className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1">{tier}</p>
      <p className="font-bold text-white">{reward}</p>
    </div>
  );
}
