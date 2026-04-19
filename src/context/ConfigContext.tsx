import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

interface SiteConfig {
  heroTitle: string;
  heroDescription: string;
  serverIp: string;
  features: any[];
  shopPackages: any[];
  wikiSections: any[];
  isMaintenance: boolean;
  maintenanceMessage: string;
}

const DEFAULT_CONFIG: SiteConfig = {
  heroTitle: "AERO NETWORK",
  heroDescription: "Hệ thống máy chủ Minecraft hàng đầu Việt Nam với trải nghiệm không giật lag, lối chơi đa dạng và cộng đồng văn minh.",
  serverIp: "PLAY.AEROMC.NET",
  isMaintenance: false,
  maintenanceMessage: "Máy chủ đang bảo trì định kỳ. Vui lòng quay lại sau ít phút!",
  features: [
    { title: "Earth Survival", description: "Xây dựng vương quốc trên bản đồ trái đất tỉ lệ 1:1000.", icon: "🌍" },
    { title: "Skyblock PvP", description: "Hòn đảo lơ lửng với hệ thống PvP kịch tính.", icon: "⚔️" },
    { title: "Bedwars", description: "Bảo vệ giường và phá hủy đối thủ trong các trận chiến nhanh.", icon: "🛏️" }
  ],
  shopPackages: [
    { id: 1, name: "Hạng VIP", price: "50,000đ", color: "from-yellow-400 to-orange-500", features: ["Tên màu vàng", "Bay trong lobby", "Kit VIP hàng tuần", "10,000 Coins"], icon: "star" },
    { id: 2, name: "Hạng MVP", price: "150,000đ", color: "from-cyan-400 to-blue-500", features: ["Tên màu xanh", "Lệnh /fix", "Kit MVP hàng tuần", "50,000 Coins", "Vào server đầy"], icon: "award" },
    { id: 3, name: "Hạng AERO", price: "500,000đ", color: "from-brand-primary to-brand-secondary", features: ["Tất cả quyền MVP", "Prefix [AERO] rực rỡ", "Lệnh /fly mọi nơi", "200,000 Coins", "Gói vật phẩm giới hạn"], icon: "zap" }
  ],
  wikiSections: [
    { id: "getting-started", title: "Bắt đầu khởi nghiệp", content: "Chào mừng bạn đến với AeroMC! Khi mới vào game, hãy sử dụng lệnh /kit tân thủ để nhận các trang bị cơ bản." },
    { id: "ranks", title: "Hệ thống Hạng", content: "Máy chủ có hệ thống hạng đa dạng từ VIP, MVP đến AERO." }
  ]
};

interface ConfigContextType {
  config: SiteConfig;
  updateConfig: (newConfig: Partial<SiteConfig>) => Promise<void>;
  loading: boolean;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'settings', 'general'), (snap) => {
      if (snap.exists()) {
        setConfig({ ...DEFAULT_CONFIG, ...snap.data() } as SiteConfig);
      } else {
        // Init with defaults if not exists
        setDoc(doc(db, 'settings', 'general'), DEFAULT_CONFIG);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const updateConfig = async (newConfig: Partial<SiteConfig>) => {
    const docRef = doc(db, 'settings', 'general');
    await setDoc(docRef, { ...config, ...newConfig }, { merge: true });
  };

  return (
    <ConfigContext.Provider value={{ config, updateConfig, loading }}>
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const context = useContext(ConfigContext);
  if (!context) throw new Error("useConfig must be used within ConfigProvider");
  return context;
}
