import { ReactNode } from 'react';
import { Box, Github, Twitter, MessageSquare } from 'lucide-react';

export default function Footer({ onLogoClick }: { onLogoClick?: () => void }) {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-black/40">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer select-none active:scale-95 transition-transform"
            onClick={onLogoClick}
          >
            <div className="font-display font-black text-xl text-white tracking-[2px]">
              AERO<span className="text-brand-primary">MC</span>
            </div>
          </div>
          <p className="text-text-dim text-xs font-medium">
            © 2026 AeroMC Network. Not an official Minecraft product.
            <br />
            Minecraft is a trademark of Mojang Synergies AB.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 text-xs font-bold text-text-dim uppercase tracking-wider">
          <a href="#" className="hover:text-brand-primary transition-colors">Điều Khoản</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Bảo Mật</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Liên Hệ</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Wiki</a>
        </div>

        <div className="flex items-center gap-4">
          <SocialIcon icon={<Twitter size={18} />} />
          <SocialIcon icon={<Github size={18} />} />
          <SocialIcon icon={<MessageSquare size={18} />} />
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: ReactNode }) {
  return (
    <a href="#" className="w-9 h-9 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center text-text-dim hover:text-white transition-all">
      {icon}
    </a>
  );
}

