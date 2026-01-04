import Link from 'next/link';
import { FileText, Home, Cpu, Layers, Command } from 'lucide-react';
import { getAllPosts } from '@/lib/markdown';

export default function Sidebar() {
  const posts = getAllPosts();

  return (
    <aside className="hidden md:flex w-72 bg-[#0F172A] text-slate-400 min-h-screen flex-col sticky top-0 h-screen shrink-0 font-sans">
      {/* 品牌区 */}
      <div className="p-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 group-hover:scale-105 transition-transform">
            <Command className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white tracking-wide">AI WORKBENCH</h1>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5">Engineering Ops</p>
          </div>
        </Link>
      </div>
      
      {/* 导航区 */}
      <nav className="flex-1 px-4 space-y-8 overflow-y-auto custom-scrollbar">
        {/* 主要功能 */}
        <div>
          <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-3 px-3">Platform</div>
          <div className="space-y-1">
            <Link 
              href="/"
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-800 hover:text-white transition-all group"
            >
              <Home className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" />
              Dashboard
            </Link>
            <Link 
              href="/playground"
              className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md hover:bg-slate-800 hover:text-white transition-all group"
            >
              <Cpu className="w-4 h-4 text-slate-500 group-hover:text-pink-400 transition-colors" />
              Prompt Playground
            </Link>
          </div>
        </div>
        
        {/* 文档列表 */}
        <div>
          <div className="flex items-center justify-between px-3 mb-3">
            <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Knowledge Base</div>
            <span className="text-[10px] bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded-full">{posts.length}</span>
          </div>
          <div className="space-y-1">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/docs/${post.slug}`}
                className="flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-slate-800 hover:text-white transition-all group"
              >
                <FileText className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                <span className="truncate opacity-90">{post.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </nav>
      
      {/* 底部用户信息 */}
      <div className="p-4 border-t border-slate-800/50">
        <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xs text-white font-bold">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-medium text-white truncate">John Doe</div>
            <div className="text-[10px] text-slate-500 truncate">Lead Architect</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
