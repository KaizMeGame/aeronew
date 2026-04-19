import { motion } from 'motion/react';
import { Book, ChevronRight, Search, Zap, Shield, Target, Map } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

import { useConfig } from '../context/ConfigContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  zap: <Zap size={20} />,
  shield: <Shield size={20} />,
  target: <Target size={20} />,
  map: <Map size={20} />,
};

export default function Wiki() {
  const { config } = useConfig();
  const sections = config.wikiSections || [];
  const [activeTab, setActiveTab] = useState(sections[0]?.id);

  const activeSection = sections.find(s => s.id === activeTab);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div>
            <h1 className="text-5xl md:text-7xl font-black uppercase mb-4">WIKI <span className="text-brand-primary">DẪN LỐI</span></h1>
            <p className="text-text-dim font-medium max-w-xl">Tất cả thông tin về lệnh, lối chơi và quy định của AeroMC đều có tại đây.</p>
          </div>
          <div className="w-full md:w-96 glass-nav p-1 rounded-2xl flex items-center pr-4">
            <input 
              type="text" 
              placeholder="Tìm kiếm tài liệu..." 
              className="flex-1 bg-transparent border-none px-6 py-4 text-sm focus:outline-none text-white font-medium"
            />
            <Search className="text-text-dim" size={20} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Side Nav */}
          <div className="lg:col-span-4 space-y-2">
            {sections.map((section: any) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={cn(
                  "w-full flex items-center justify-between p-6 rounded-[2rem] transition-all border",
                  activeTab === section.id 
                    ? "bg-brand-primary/10 border-brand-primary/30 text-white" 
                    : "glass border-transparent text-text-dim hover:text-white"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-2xl transition-colors",
                    activeTab === section.id ? "bg-brand-primary text-black" : "bg-white/5"
                  )}>
                    {ICON_MAP[section.icon] || <Book size={20} />}
                  </div>
                  <span className="font-bold uppercase tracking-tight">{section.title}</span>
                </div>
                <ChevronRight size={18} className={cn(
                  "transition-transform",
                  activeTab === section.id ? "translate-x-0 rotate-90 md:rotate-0" : "opacity-0"
                )} />
              </button>
            ))}
          </div>

          {/* Content Area */}
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 glass p-10 md:p-20 rounded-[4rem] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-10 opacity-5">
              {activeSection && ICON_MAP[activeSection.icon]}
            </div>
            
            <div className="flex items-center gap-4 mb-8">
               <div className="w-2 h-10 bg-brand-primary rounded-full" />
               <h2 className="text-4xl font-black text-white uppercase tracking-tighter">
                {activeSection?.title}
               </h2>
            </div>

            <div className="text-text-dim text-lg font-medium leading-[1.8] space-y-6">
              <p>{activeSection?.content}</p>
              <p>Mọi thắc mắc thêm bạn có thể liên hệ với Staff của máy chủ qua Discord hoặc sử dụng lệnh /helpop trong game.</p>
            </div>

            <div className="mt-16 pt-12 border-t border-white/5 flex items-center justify-between">
              <p className="text-xs font-black text-text-dim uppercase tracking-widest">Cập nhật lần cuối: 15/04/2026</p>
              <button className="text-brand-primary font-black uppercase text-sm tracking-widest hover:underline transition-all">
                Chia sẻ trang này →
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
