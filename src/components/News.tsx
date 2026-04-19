import { useState, useEffect } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { Calendar, User } from 'lucide-react';

interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: any;
}

export default function News() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(6));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Post[];
      setPosts(postsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return null;
  if (posts.length === 0) return null;

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="font-display font-black text-4xl text-white uppercase tracking-tighter">
          TIN TỨC <span className="text-brand-primary">MỚI NHẤT</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl overflow-hidden flex flex-col group border-white/5 hover:border-brand-primary/20 transition-all"
          >
            <div className="p-8 flex-1">
              <div className="flex items-center gap-4 mb-4 text-[10px] font-bold text-text-dim uppercase tracking-widest">
                <span className="flex items-center gap-1">
                  <Calendar size={12} className="text-brand-primary" />
                  {post.createdAt?.toDate().toLocaleDateString('vi-VN')}
                </span>
                <span className="flex items-center gap-1">
                  <User size={12} className="text-brand-primary" />
                  {post.authorName}
                </span>
              </div>
              
              <h3 className="text-xl font-black text-white mb-4 group-hover:text-brand-primary transition-colors leading-tight">
                {post.title}
              </h3>
              
              <div className="text-text-dim text-sm line-clamp-3 mb-6 markdown-body">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>
            </div>
            
            <div className="px-8 py-4 bg-white/5 border-t border-white/5 flex justify-end">
              <button className="text-brand-primary font-black text-xs uppercase tracking-widest hover:translate-x-1 transition-transform">
                Xem chi tiết →
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
