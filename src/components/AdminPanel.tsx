import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogIn, LogOut, Plus, Send, X, ShieldCheck, 
  User as UserIcon, Lock, Settings, Layout, 
  ArrowRight, Loader2, AlertCircle, RefreshCw,
  Edit3, Trash2, Save, ExternalLink
} from 'lucide-react';
import { useConfig } from '../context/ConfigContext';
import { cn } from '../lib/utils';

export default function AdminPanel() {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'posts' | 'settings'>('posts');

  const { config, updateConfig } = useConfig();

  // Login form
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Post form
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Settings form
  const [tempIp, setTempIp] = useState(config.serverIp);
  const [tempTitle, setTempTitle] = useState(config.heroTitle);
  const [tempDesc, setTempDesc] = useState(config.heroDescription);
  const [tempIsMaint, setTempIsMaint] = useState(config.isMaintenance);
  const [tempMaintMsg, setTempMaintMsg] = useState(config.maintenanceMessage);
  const [updatingSettings, setUpdatingSettings] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    setTempIp(config.serverIp);
    setTempTitle(config.heroTitle);
    setTempDesc(config.heroDescription);
    setTempIsMaint(config.isMaintenance);
    setTempMaintMsg(config.maintenanceMessage);
  }, [config]);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/admin/me');
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      }
    } catch (e) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setUser(data.user);
        setUsername('');
        setPassword('');
      } else {
        setLoginError(data.message || "Tài khoản hoặc mật khẩu không đúng.");
      }
    } catch (e) {
      setLoginError("Không thể kết nối máy chủ. Vui lòng thử lại sau.");
      console.error("Login Error:", e);
    } finally {
      setLoginLoading(false);
    }
  };

  const [showJsonEditor, setShowJsonEditor] = useState(false);
  const [jsonContent, setJsonContent] = useState(JSON.stringify(config, null, 2));

  useEffect(() => {
    setJsonContent(JSON.stringify(config, null, 2));
  }, [config]);

  const handleUpdateJsonConfig = async () => {
    try {
      const parsed = JSON.parse(jsonContent);
      await updateConfig(parsed);
      alert("Cập nhật cấu hình nâng cao thành công!");
      setShowJsonEditor(false);
    } catch (e) {
      alert("Lỗi định dạng JSON");
    }
  };

  const handleUpdateGeneralSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdatingSettings(true);
    try {
      await updateConfig({
        serverIp: tempIp,
        heroTitle: tempTitle,
        heroDescription: tempDesc,
        isMaintenance: tempIsMaint,
        maintenanceMessage: tempMaintMsg
      });
      alert("Cập nhật cài đặt thành công!");
    } catch (e) {
      alert("Lỗi khi cập nhật cài đặt!");
    } finally {
      setUpdatingSettings(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setUser(null);
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);

    try {
      await addDoc(collection(db, 'posts'), {
        title,
        content,
        authorId: 'admin-legacy-id',
        authorName: user.username,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setContent('');
      setIsFormOpen(false);
      alert("Đã đăng bài viết mới!");
    } catch (error) {
      console.error(error);
      alert("Lỗi khi đăng bài: " + (error as any).message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="py-24 flex items-center justify-center">
      <Loader2 className="animate-spin text-brand-primary" size={32} />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 mb-24 relative z-50" id="admin-panel">
      {!user ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md mx-auto"
        >
          <div className="glass p-10 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden bg-bg-dark/60">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 blur-3xl -z-10" />
            
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-brand-primary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 border border-brand-primary/20">
                <ShieldCheck className="text-brand-primary" size={40} />
              </div>
              <h2 className="text-3xl font-display font-black text-white uppercase tracking-tighter mb-2 italic">AERO ADMIN</h2>
              <p className="text-text-dim text-xs font-medium uppercase tracking-[0.2em]">Cổng quản trị máy chủ</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest ml-4">Tài khoản</label>
                <div className="relative">
                  <UserIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-text-dim" size={18} />
                  <input
                    required
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Nhập tài khoản"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest ml-4">Mật khẩu</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-text-dim" size={18} />
                  <input
                    required
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl pl-14 pr-6 py-4 text-white focus:outline-none focus:border-brand-primary transition-all font-medium"
                  />
                </div>
              </div>

              <AnimatePresence>
                {loginError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex gap-3 text-red-400 text-xs font-semibold"
                  >
                    <AlertCircle size={16} className="shrink-0" />
                    {loginError}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                disabled={loginLoading}
                type="submit"
                className="w-full bg-brand-primary text-black py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 transition-all font-display"
              >
                {loginLoading ? <Loader2 className="animate-spin" size={20} /> : (
                  <>Truy cập hệ thống <ArrowRight size={20} /></>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {/* Header Bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 glass p-6 md:p-8 rounded-[2.5rem] border border-white/10 bg-bg-dark/40">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
                <UserIcon className="text-brand-primary" size={32} />
              </div>
              <div className="text-left">
                <h3 className="font-display font-black text-2xl text-white uppercase tracking-tighter leading-none mb-1 italic">Hệ Thống Quản Trị</h3>
                <p className="text-text-dim text-xs font-bold uppercase tracking-widest">
                  Xin chào, <span className="text-brand-primary">{user.username}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 flex-wrap justify-center">
              <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/5">
                <button 
                  onClick={() => setActiveTab('posts')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === 'posts' ? "bg-brand-primary text-black shadow-lg" : "text-text-dim hover:text-white"
                  )}
                >
                  <Layout size={14} /> Bài viết
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={cn(
                    "flex items-center gap-2 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === 'settings' ? "bg-brand-primary text-black shadow-lg" : "text-text-dim hover:text-white"
                  )}
                >
                  <Settings size={14} /> Cấu hình
                </button>
              </div>
              
              <button
                onClick={handleLogout}
                title="Đăng xuất"
                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all"
              >
                <LogOut size={20} />
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="glass p-8 md:p-12 rounded-[3.5rem] border border-white/10 bg-bg-dark/20 relative overflow-hidden min-h-[500px]">
             {/* Subtitle Decoration */}
             <div className="absolute top-12 left-12 italic serif opacity-5 text-8xl font-black pointer-events-none select-none text-white uppercase">
               {activeTab === 'posts' ? 'Posts' : 'Config'}
             </div>

            {activeTab === 'posts' ? (
              <div className="relative z-10">
                <div className="max-w-2xl mx-auto text-center py-20">
                  <h4 className="text-4xl font-display font-black text-white uppercase mb-4 italic tracking-tighter">Quản lý nội dung</h4>
                  <p className="text-text-dim mb-12 text-lg">Đăng các bản tin, cập nhật mới nhất cho cộng đồng AeroMC.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <button
                      onClick={() => setIsFormOpen(true)}
                      className="group flex flex-col items-center justify-center gap-4 p-10 bg-brand-primary/5 border border-brand-primary/20 rounded-[2.5rem] hover:bg-brand-primary/10 transition-all hover:scale-[1.02]"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-primary text-black flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform">
                        <Plus size={32} />
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-white">Viết bài mới</span>
                    </button>
                    
                    <a 
                      href="/forum"
                      className="group flex flex-col items-center justify-center gap-4 p-10 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/10 transition-all hover:scale-[1.02]"
                    >
                      <div className="w-16 h-16 rounded-full bg-white/10 text-white flex items-center justify-center group-hover:-rotate-12 transition-transform">
                        <ExternalLink size={28} />
                      </div>
                      <span className="text-xs font-black uppercase tracking-widest text-white">Xem forum</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative z-10 max-w-4xl mx-auto">
                <form onSubmit={handleUpdateGeneralSettings} className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                       <h5 className="text-xs font-black text-brand-primary uppercase tracking-[0.3em] mb-4">Thông tin cơ bản</h5>
                       
                       <div className="space-y-3">
                        <label className="text-[10px] font-black text-text-dim uppercase tracking-widest ml-1">Địa chỉ Server IP</label>
                        <input
                          required
                          type="text"
                          value={tempIp}
                          onChange={(e) => setTempIp(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary font-bold"
                        />
                       </div>

                       <div className="space-y-3">
                        <label className="text-[10px] font-black text-text-dim uppercase tracking-widest ml-1">Tiêu đề Hero</label>
                        <input
                          required
                          type="text"
                          value={tempTitle}
                          onChange={(e) => setTempTitle(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary font-bold"
                        />
                       </div>

                       <div className="space-y-3">
                        <label className="text-[10px] font-black text-text-dim uppercase tracking-widest ml-1">Mô tả Hero</label>
                        <textarea
                          required
                          rows={4}
                          value={tempDesc}
                          onChange={(e) => setTempDesc(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-primary font-semibold resize-none"
                        />
                       </div>
                    </div>

                    <div className="space-y-6">
                       <h5 className="text-xs font-black text-red-500 uppercase tracking-[0.3em] mb-4">Trạng thái bảo trì</h5>
                       
                       <div className="p-8 bg-red-500/5 border border-red-500/20 rounded-[2rem] space-y-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-white font-bold uppercase text-xs mb-1">Chế độ bảo trì</p>
                              <p className="text-text-dim text-[10px] font-medium leading-tight">Khi bật, người chơi sẽ không thể xem nội dung website.</p>
                            </div>
                            <button 
                              type="button"
                              onClick={() => setTempIsMaint(!tempIsMaint)}
                              className={cn(
                                "w-16 h-9 rounded-full transition-all relative p-1 shadow-inner",
                                tempIsMaint ? "bg-red-500" : "bg-white/10"
                              )}
                            >
                              <motion.div 
                                animate={{ x: tempIsMaint ? 28 : 0 }}
                                className="w-7 h-7 bg-white rounded-full shadow-lg"
                              />
                            </button>
                          </div>

                          <AnimatePresence>
                            {tempIsMaint && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="space-y-3 pt-4 border-t border-red-500/10"
                              >
                                <label className="text-[10px] font-black text-red-400 uppercase tracking-widest ml-1">Thông báo bảo trì</label>
                                <input
                                  type="text"
                                  value={tempMaintMsg}
                                  onChange={(e) => setTempMaintMsg(e.target.value)}
                                  placeholder="Website đang bảo trì..."
                                  className="w-full bg-black/40 border border-red-500/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-red-500 text-sm font-medium"
                                />
                              </motion.div>
                            )}
                          </AnimatePresence>
                       </div>

                       <div className="pt-4">
                          <button 
                            type="button"
                            onClick={() => setShowJsonEditor(true)}
                            className="w-full flex items-center justify-between p-6 bg-white/5 border border-white/10 rounded-2xl text-text-dim hover:text-white transition-all group"
                          >
                            <span className="text-[10px] font-black uppercase tracking-widest">Cấu hình nâng cao (JSON)</span>
                            <Settings className="group-hover:rotate-90 transition-transform" size={18} />
                          </button>
                       </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-10 border-t border-white/5">
                    <button
                      disabled={updatingSettings}
                      type="submit"
                      className="inline-flex items-center gap-3 px-12 py-5 bg-brand-primary text-black rounded-2xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-primary/20 font-display"
                    >
                      {updatingSettings ? <Loader2 className="animate-spin" size={24} /> : (
                        <><Save size={24} /> Lưu toàn bộ cài đặt</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modals remain similarly structured but with visual polish */}
      {/* ... keeping Modals inside AnimatePresence ... */}
      <AnimatePresence>
        {showJsonEditor && (
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="glass-dark w-full max-w-4xl p-10 rounded-[3rem] border border-white/10 shadow-2xl"
            >
               <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-display font-black text-white uppercase tracking-tighter italic">Advanced Configuration</h3>
                <button onClick={() => setShowJsonEditor(false)} className="p-3 text-text-dim hover:text-white bg-white/5 rounded-xl transition-colors">
                  <X size={24} />
                </button>
               </div>
               
               <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-4 mb-6">
                 <p className="text-[10px] text-red-400 font-black uppercase tracking-widest">CẢNH BÁO: BẠN ĐANG CHỈNH SỬA DỮ LIỆU GỐC. MỌI SAI SÓT CÓ THỂ LÀM HỎNG WEBSITE.</p>
               </div>

               <textarea
                value={jsonContent}
                onChange={(e) => setJsonContent(e.target.value)}
                className="w-full h-[50vh] bg-black/50 border border-white/10 rounded-3xl p-8 font-mono text-xs text-brand-primary focus:outline-none focus:border-brand-primary mb-8"
               />
               <div className="flex gap-4">
                <button 
                  onClick={handleUpdateJsonConfig}
                  className="flex-[2] bg-brand-primary text-black py-5 rounded-2xl font-black uppercase tracking-widest hover:scale-[1.02] transition-all font-display"
                >
                  Ghi đè cấu hình
                </button>
                <button 
                  onClick={() => setShowJsonEditor(false)}
                  className="flex-1 bg-white/5 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-white/10 transition-all font-display"
                >
                  Đóng
                </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isFormOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFormOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl glass-dark p-10 rounded-[3.5rem] border border-white/10 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-brand-primary/10 rounded-2xl">
                    <Edit3 className="text-brand-primary" size={24} />
                  </div>
                  <h2 className="font-display font-black text-2xl text-white uppercase italic">Viết bài mới</h2>
                </div>
                <button onClick={() => setIsFormOpen(false)} className="text-text-dim hover:text-white p-3 bg-white/5 rounded-2xl transition-all">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest ml-1">Tiêu đề bản tin</label>
                  <input
                    required
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Nhập tiêu đề hấp dẫn..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-brand-primary transition-all font-bold text-lg"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-brand-primary uppercase tracking-widest ml-1">Nội dung chi tiết</label>
                  <textarea
                    required
                    rows={10}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Sử dụng Markdown để bài viết đẹp hơn..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-brand-primary transition-all resize-none font-medium leading-relaxed"
                  />
                </div>
                <button
                  disabled={submitting}
                  type="submit"
                  className="w-full bg-brand-primary text-black py-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 transition-all font-display shadow-lg shadow-brand-primary/20"
                >
                  {submitting ? <Loader2 className="animate-spin" size={24} /> : <><Send size={24} /> Xuất bản bài viết</>}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
