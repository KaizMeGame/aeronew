import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16 flex justify-center"
    >
      <div className="w-full glass-nav flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex items-center gap-2 text-white font-black text-2xl tracking-[2px]">
            AERO<span className="text-brand-primary">MC</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" label="Trang chủ" active={location.pathname === "/"} />
          <NavLink to="/shop" label="Cửa hàng" active={location.pathname === "/shop"} />
          <NavLink to="/forum" label="Diễn đàn" active={location.pathname === "/forum"} />
          <NavLink to="/vote" label="Bình chọn" active={location.pathname === "/vote"} />
          <NavLink to="/wiki" label="Wiki" active={location.pathname === "/wiki"} />
        </div>

        <div className="flex items-center gap-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-primary text-black px-6 py-2.5 rounded-lg text-sm font-extrabold transition-all uppercase"
          >
            Tham Gia Ngay
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ to, label, active }: { to: string, label: string, active?: boolean }) {
  return (
    <Link 
      to={to} 
      className={cn(
        "text-sm font-semibold uppercase tracking-[1px] transition-all relative pb-1",
        active ? "text-white" : "text-text-dim hover:text-white"
      )}
    >
      {label}
      {active && (
        <motion.div 
          layoutId="nav-active"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
        />
      )}
    </Link>
  );
}


