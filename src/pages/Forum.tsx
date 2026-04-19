import { motion } from 'motion/react';
import { MessageSquare, Heart, Share2, Search, Filter, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

const POSTS = [
  {
    id: 1,
    user: "SkyKing",
    avatar: "https://picsum.photos/seed/sky/100/100",
    content: "Vừa xây xong đảo Skyblock mới, anh em vào tham quan nhé! Coords: /is h SkyKing",
    time: "2 giờ trước",
    likes: 24,
    comments: 8,
    category: "Thảo luận"
  },
  {
    id: 2,
    user: "AdminKZ",
    avatar: "https://picsum.photos/seed/admin/100/100",
    content: "Thông báo bảo trì định kỳ vào sáng thứ 2 tuần tới để cập nhật hệ thống chống hack mới.",
    time: "5 giờ trước",
    likes: 156,
    comments: 42,
    category: "Thông báo"
  },
  {
    id: 3,
    user: "NoobPro",
    avatar: "https://picsum.photos/seed/noob/100/100",
    content: "Mọi người cho hỏi cách nâng cấp cuốc Skyblock lên Tier 5 nhanh nhất với?",
    time: "1 ngày trước",
    likes: 12,
    comments: 15,
    category: "Hỏi đáp"
  }
];

export default function Forum() {
  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-black uppercase mb-2">DIỄN ĐÀN <span className="text-brand-primary">CỘNG ĐỒNG</span></h1>
            <p className="text-text-dim font-medium tracking-tight">Nơi thảo luận, chia sẻ và gắn kết cùng cộng đồng AeroMC.</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-primary text-black rounded-xl font-black uppercase text-sm hover:scale-105 transition-all">
            <Plus size={18} /> Đăng Bài Mới
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="glass p-6 rounded-[2rem]">
              <div className="relative mb-6">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim" size={16} />
                <input 
                  type="text" 
                  placeholder="Tìm kiếm..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-brand-primary"
                />
              </div>
              
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-text-dim mb-4">Danh mục</p>
                <CategoryItem label="Tất cả" active />
                <CategoryItem label="Thông báo" />
                <CategoryItem label="Sự kiện" />
                <CategoryItem label="Hỏi đáp" />
                <CategoryItem label="Báo lỗi" />
              </div>
            </div>
          </aside>

          {/* Feed */}
          <div className="lg:col-span-3 space-y-6">
            {POSTS.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass p-8 rounded-[2.5rem] hover:border-brand-primary/20 transition-all border border-white/5"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <img src={post.avatar} alt={post.user} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-brand-primary/20" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-white leading-none mb-1">{post.user}</h4>
                      <p className="text-[10px] text-text-dim uppercase font-black tracking-widest">{post.time}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase rounded-full border border-brand-primary/20">
                    {post.category}
                  </span>
                </div>

                <p className="text-white text-lg font-medium leading-relaxed mb-8">
                  {post.content}
                </p>

                <div className="flex items-center gap-6 pt-6 border-t border-white/5">
                  <button className="flex items-center gap-2 text-text-dim hover:text-brand-primary transition-colors text-sm font-bold uppercase">
                    <Heart size={18} /> {post.likes}
                  </button>
                  <button className="flex items-center gap-2 text-text-dim hover:text-brand-primary transition-colors text-sm font-bold uppercase">
                    <MessageSquare size={18} /> {post.comments}
                  </button>
                  <button className="flex items-center gap-2 text-text-dim hover:text-brand-primary transition-colors text-sm font-bold uppercase ml-auto">
                    <Share2 size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryItem({ label, active }: { label: string, active?: boolean }) {
  return (
    <button className={cn(
      "w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all",
      active ? "bg-brand-primary text-black" : "text-text-dim hover:bg-white/5 hover:text-white"
    )}>
      {label}
    </button>
  );
}
