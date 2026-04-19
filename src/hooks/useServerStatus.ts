import { useState, useEffect } from 'react';

export interface ServerStatusData {
  online: boolean;
  players: {
    online: number;
    max: number;
  };
  version: string;
  motd: string[];
  icon?: string;
  hostname: string;
}

export function useServerStatus(ip: string) {
  const [status, setStatus] = useState<ServerStatusData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const response = await fetch(`https://api.mcsrvstat.us/3/${ip}`);
        const data = await response.json();
        
        if (data) {
          setStatus({
            online: data.online,
            players: {
              online: data.players?.online || 0,
              max: data.players?.max || 0,
            },
            version: data.version || "Unknown",
            motd: data.motd?.clean || [],
            icon: data.icon,
            hostname: data.hostname || ip
          });
        }
      } catch (error) {
        console.error("Failed to fetch server status", error);
        setStatus({
          online: false,
          players: { online: 0, max: 0 },
          version: "N/A",
          motd: ["Server is currently unreachable"],
          hostname: ip
        });
      } finally {
        setLoading(false);
      }
    }

    fetchStatus();
    // Refresh every 60 seconds
    const interval = setInterval(fetchStatus, 60000);
    return () => clearInterval(interval);
  }, [ip]);

  return { status, loading };
}
