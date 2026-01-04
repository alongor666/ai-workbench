import { getAllPosts } from '@/lib/markdown';
import { initialPrompts } from '@/data/prompts';
import { Terminal, BookOpen, ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const posts = getAllPosts();
  const promptCount = initialPrompts.length;

  return (
    <div className="flex-1 bg-[#F8FAFC] min-h-screen p-8 lg:p-16 overflow-y-auto">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Welcome Section */}
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
            <p className="text-slate-500 mt-2">Welcome back to your AI engineering hub.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/playground" className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-lg hover:border-slate-300 transition-colors shadow-sm">
              New Prompt
            </Link>
            <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
              Generate Report
            </button>
          </div>
        </div>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-500">Total Prompts</span>
              <Terminal className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-bold text-slate-900">{promptCount}</div>
            <div className="mt-2 text-xs text-emerald-600 flex items-center font-medium">
              +2 this week
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-500">Documents</span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-bold text-slate-900">{posts.length}</div>
            <div className="mt-2 text-xs text-slate-400 font-medium">
              Last updated 2h ago
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-slate-500">API Usage</span>
              <Zap className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-bold text-slate-900">98%</div>
            <div className="mt-2 text-xs text-slate-400 font-medium">
              Operational
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-xl border border-transparent shadow-lg text-white">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-white/80">Pro Plan</span>
              <Sparkles className="w-4 h-4 text-white/80" />
            </div>
            <div className="text-3xl font-bold">Active</div>
            <div className="mt-2 text-xs text-white/60 font-medium">
              Valid until Dec 2026
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Prompts */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-semibold text-slate-900">Recommended Actions</h3>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="p-6 hover:bg-slate-50 transition-colors flex gap-4 cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-100 transition-colors">
                  <Terminal className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-slate-900">Run Code Review</h4>
                  <p className="text-sm text-slate-500 mt-1">Analyze current project for security vulnerabilities.</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 self-center" />
              </div>

              <div className="p-6 hover:bg-slate-50 transition-colors flex gap-4 cursor-pointer group">
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-100 transition-colors">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-slate-900">Validate Architecture</h4>
                  <p className="text-sm text-slate-500 mt-1">Check compliance with governance standards.</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 self-center" />
              </div>
            </div>
          </div>

          {/* Recent Docs */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm h-fit">
             <div className="p-6 border-b border-slate-100">
               <h3 className="font-semibold text-slate-900">Knowledge Base</h3>
             </div>
             <div className="p-2">
               {posts.map(post => (
                 <Link 
                  key={post.slug} 
                  href={`/docs/${post.slug}`}
                  className="block p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                   <div className="flex items-center justify-between mb-1">
                     <span className="text-xs font-semibold text-slate-700 group-hover:text-indigo-600 truncate max-w-[180px]">
                       {post.title}
                     </span>
                     <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">Doc</span>
                   </div>
                   <div className="text-xs text-slate-500 truncate">
                     /content/{post.slug}.md
                   </div>
                 </Link>
               ))}
             </div>
             <div className="p-4 border-t border-slate-100 bg-slate-50/50 rounded-b-xl">
               <Link href="#" className="text-xs font-medium text-slate-500 hover:text-indigo-600 flex justify-center">
                 View all documents
               </Link>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}