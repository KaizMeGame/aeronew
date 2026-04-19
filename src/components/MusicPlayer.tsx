import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, List, X, Search, Loader2, Link as LinkIcon, Youtube } from 'lucide-react';
import { cn } from '../lib/utils';
import ReactPlayer from 'react-player';

// Track interface remains same
interface Track {
  id: string;
  name: string;
  artist_name: string;
  audio: string;
  image: string;
  duration: number;
}

const Player = ReactPlayer as any;

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('V-Pop');
  const [searching, setSearching] = useState(false);
  
  const [progress, setProgress] = useState(0);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
  const [view, setView] = useState<'player' | 'list'>('player');
  const [mode, setMode] = useState<'search' | 'link'>('search');
  const [customUrl, setCustomUrl] = useState('');

  const playerRef = useRef<any>(null);

  const fetchTracks = async (query: string) => {
    setSearching(true);
    try {
      const enhancedQuery = query.toLowerCase().includes('viet') ? query : `${query} viet`;
      const response = await fetch(`https://api.jamendo.com/v3.0/tracks/?client_id=56d30c95&format=json&limit=20&search=${encodeURIComponent(enhancedQuery)}&order=popularity_week&include=musicinfo`);
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        setTracks(data.results.map((t: any) => ({
          id: t.id,
          name: t.name,
          artist_name: t.artist_name,
          audio: t.audio,
          image: t.album_image || t.image || 'https://picsum.photos/seed/music/200/200',
          duration: t.duration
        })));
        setCurrentIndex(0);
        setMode('search');
      } else if (query === 'V-Pop') {
        const fallbackRes = await fetch(`https://api.jamendo.com/v3.0/tracks/?client_id=56d30c95&format=json&limit=20&search=lofi&order=popularity_week`);
        const fallbackData = await fallbackRes.json();
        if (fallbackData.results) {
          setTracks(fallbackData.results);
          setCurrentIndex(0);
          setMode('search');
        }
      }
    } catch (error) {
      console.error("Error fetching music:", error);
    } finally {
      setLoading(false);
      setSearching(false);
    }
  };

  useEffect(() => {
    fetchTracks(searchQuery);
  }, []);

  const handlePlayCustomUrl = () => {
    if (!customUrl) return;
    setMode('link');
    setIsPlaying(true);
    setView('player');
  };

  const currentTrack = mode === 'search' ? tracks[currentIndex] : null;
  const activeUrl = mode === 'search' ? currentTrack?.audio : customUrl;

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    if (mode === 'search') {
      setCurrentIndex((prev) => (prev + 1) % tracks.length);
    }
  };

  const prevTrack = () => {
    if (mode === 'search') {
      setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    }
  };

  const handleProgress = (state: { played: number, playedSeconds: number }) => {
    setProgress(state.played * 100);
    setPlayedSeconds(state.playedSeconds);
  };

  const handleDuration = (d: number) => {
    setDuration(d);
  };

  const handleEnd = () => {
    if (mode === 'search') {
      nextTrack();
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <div className="hidden">
        <Player
          ref={playerRef}
          url={activeUrl || ''}
          playing={isPlaying}
          onProgress={(state: any) => handleProgress(state)}
          onDuration={handleDuration}
          onEnded={handleEnd}
          width="0"
          height="0"
          config={{
            youtube: {
              embedOptions: { origin: window.location.origin }
            }
          }}
        />
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="glass-dark w-80 p-6 rounded-[2.5rem] mb-4 border border-brand-primary/20 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <h3 className="text-xs font-black text-white uppercase tracking-widest">
                  {view === 'player' ? 'Aero Radio' : 'Danh sách phát'}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setView(view === 'player' ? 'list' : 'player')} className="text-text-dim hover:text-white">
                  {view === 'player' ? <List size={16} /> : <Music size={16} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="text-text-dim hover:text-white">
                  <X size={16} />
                </button>
              </div>
            </div>

            {view === 'player' ? (
              <>
                <div className="flex gap-2 mb-4">
                  <button 
                    onClick={() => setMode('search')}
                    className={cn(
                      "flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all border",
                      mode === 'search' ? "bg-brand-primary text-black border-brand-primary" : "bg-white/5 border-white/10 text-text-dim"
                    )}
                  >
                    Hệ Thống
                  </button>
                  <button 
                   onClick={() => setMode('link')}
                   className={cn(
                     "flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all border",
                     mode === 'link' ? "bg-brand-primary text-black border-brand-primary" : "bg-white/5 border-white/10 text-text-dim"
                   )}
                  >
                    Dùng Link
                  </button>
                </div>

                {mode === 'search' ? (
                  <div className="relative mb-6">
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && fetchTracks(searchQuery)}
                      placeholder="Tìm nhạc (V-Pop, EDM...)"
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-brand-primary transition-all"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" size={14} />
                    {searching && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-primary animate-spin" size={14} />}
                  </div>
                ) : (
                  <div className="relative mb-6 flex gap-2">
                    <div className="relative flex-1">
                      <input 
                        type="text" 
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handlePlayCustomUrl()}
                        placeholder="Link YT, SoundCloud, Zing..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-brand-primary transition-all"
                      />
                      <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-text-dim" size={14} />
                    </div>
                    <button 
                      onClick={handlePlayCustomUrl}
                      className="bg-brand-primary text-black p-2 rounded-xl shadow-lg shadow-brand-primary/20"
                    >
                      <Play size={14} fill="currentColor" />
                    </button>
                  </div>
                )}

                {loading && mode === 'search' ? (
                  <div className="py-12 text-center">
                    <Loader2 className="mx-auto text-brand-primary animate-spin mb-2" size={24} />
                    <p className="text-[10px] text-text-dim uppercase font-black">Đang tải giai điệu...</p>
                  </div>
                ) : (currentTrack || mode === 'link') ? (
                  <div className="text-center">
                    <div className="relative w-32 h-32 mx-auto mb-6">
                      <motion.div 
                        animate={{ rotate: isPlaying ? 360 : 0 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        className="w-full h-full rounded-full border-2 border-brand-primary/30 p-2"
                      >
                        <div className="w-full h-full rounded-full bg-white/5 overflow-hidden flex items-center justify-center">
                          {mode === 'search' ? (
                            <img 
                              src={currentTrack?.image} 
                              alt="Art" 
                              className="w-full h-full object-cover shadow-lg"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            customUrl.includes('youtube') ? <Youtube className="text-red-500" size={48} /> : <Music className="text-brand-primary" size={48} />
                          )}
                        </div>
                      </motion.div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-4 h-4 bg-bg-dark rounded-full border-2 border-brand-primary/50" />
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-white font-bold truncate text-sm mb-1">
                        {mode === 'search' ? currentTrack?.name : 'Âm nhạc từ liên kết'}
                      </h4>
                      <p className="text-[10px] text-brand-primary font-black uppercase tracking-tighter">
                        {mode === 'search' ? currentTrack?.artist_name : 'Custom Link Player'}
                      </p>
                    </div>

                    {/* Progress bar */}
                    <div className="h-1 w-full bg-white/5 rounded-full mb-8 overflow-hidden cursor-pointer">
                      <motion.div 
                        className="h-full bg-brand-primary shadow-[0_0_10px_rgba(0,210,255,0.5)]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-center gap-6">
                      <button onClick={prevTrack} disabled={mode === 'link'} className="text-text-dim hover:text-white transition-colors disabled:opacity-30">
                        <SkipBack size={20} />
                      </button>
                      <button 
                        onClick={togglePlay}
                        className="w-12 h-12 bg-brand-primary text-black rounded-full flex items-center justify-center shadow-lg shadow-brand-primary/20 hover:scale-110 transition-all"
                      >
                        {isPlaying ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
                      </button>
                      <button onClick={nextTrack} disabled={mode === 'link'} className="text-text-dim hover:text-white transition-colors disabled:opacity-30">
                        <SkipForward size={20} />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-12 text-center text-text-dim text-xs">
                    Không tìm thấy bài hát nào. 
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {tracks.map((track, i) => (
                  <button
                    key={track.id}
                    onClick={() => {
                      setCurrentIndex(i);
                      setMode('search');
                      setView('player');
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 p-2 rounded-xl border border-transparent transition-all text-left",
                      (currentIndex === i && mode === 'search') ? "bg-brand-primary/10 border-brand-primary/20" : "hover:bg-white/5"
                    )}
                  >
                    <img src={track.image} className="w-10 h-10 rounded-lg object-cover" alt="" referrerPolicy="no-referrer" />
                    <div className="flex-1 overflow-hidden">
                      <h5 className={cn("text-xs font-bold truncate", (currentIndex === i && mode === 'search') ? "text-brand-primary" : "text-white")}>
                        {track.name}
                      </h5>
                      <p className="text-[10px] text-text-dim uppercase font-black">{track.artist_name}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-all border",
          isOpen ? "bg-brand-primary text-black border-brand-primary" : "glass-dark text-brand-primary border-brand-primary/20"
        )}
      >
        {isPlaying ? (
          <div className="flex items-end gap-0.5 h-4">
            <motion.div animate={{ height: [8, 16, 8] }} transition={{ duration: 0.5, repeat: Infinity }} className="w-0.5 bg-current" />
            <motion.div animate={{ height: [12, 6, 12] }} transition={{ duration: 0.4, repeat: Infinity }} className="w-0.5 bg-current" />
            <motion.div animate={{ height: [4, 14, 4] }} transition={{ duration: 0.6, repeat: Infinity }} className="w-0.5 bg-current" />
            <motion.div animate={{ height: [10, 4, 10] }} transition={{ duration: 0.3, repeat: Infinity }} className="w-0.5 bg-current" />
          </div>
        ) : (
          <Music size={24} />
        )}
      </motion.button>
    </div>
  );
}
