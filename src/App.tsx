/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ConfigProvider } from './context/ConfigContext';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIChatbot from './components/AIChatbot';
import LiveNotifications from './components/LiveNotifications';
import MusicPlayer from './components/MusicPlayer';

import Home from './pages/Home';
import Shop from './pages/Shop';
import Forum from './pages/Forum';
import Vote from './pages/Vote';
import Wiki from './pages/Wiki';

import { useConfig } from './context/ConfigContext';
import Maintenance from './components/Maintenance';

function AnimatedRoutes({ showAdmin }: { showAdmin: boolean }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home showAdmin={showAdmin} />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/vote" element={<Vote />} />
          <Route path="/wiki" element={<Wiki />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function SiteWrapper() {
  const { config, loading } = useConfig();
  const [showAdmin, setShowAdmin] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleLogoClick = () => {
    const nextCount = clickCount + 1;
    if (nextCount >= 5) {
      setShowAdmin(true);
      setClickCount(0);
      setTimeout(() => {
        document.getElementById('admin-panel')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setClickCount(nextCount);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#050b18] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If maintenance is on AND admin panel is NOT shown, block view
  if (config.isMaintenance && !showAdmin) {
    return <Maintenance message={config.maintenanceMessage} onAdminClick={handleLogoClick} />;
  }

  return (
    <div className="relative min-h-screen transition-colors duration-300">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-secondary/5 blur-[200px]" />
      </div>

      <Navbar />
      
      <main>
        <AnimatedRoutes showAdmin={showAdmin} />
      </main>

      <Footer onLogoClick={handleLogoClick} />
      <AIChatbot />
      <LiveNotifications />
      <MusicPlayer />
    </div>
  );
}

export default function App() {
  return (
    <ConfigProvider>
      <Router>
        <SiteWrapper />
      </Router>
    </ConfigProvider>
  );
}






