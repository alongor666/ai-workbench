import { getPostBySlug, getPostSlugs } from '@/lib/markdown';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';
import { Calendar, User, Clock, Hash, ChevronRight } from 'lucide-react';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.md$/, ''),
  }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  
  try {
    const post = getPostBySlug(slug);

    // 简单的正则表达式提取目录 (仅 H2, H3)
    const headings = post.content.match(/^#{2,3}\s+(.*)/gm)?.map(heading => {
      const level = heading.startsWith('###') ? 3 : 2;
      const text = heading.replace(/^#{2,3}\s+/, '');
      const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\u4e00-\u9fa5-]/g, ''); // 简单的 ID 生成逻辑
      return { level, text, id };
    }) || [];
    
    return (
      <div className="flex justify-center w-full bg-[#F8FAFC]">
        <div className="w-full max-w-[90rem] flex flex-col lg:flex-row gap-12 px-6 py-12 lg:px-12">
          
          {/* 主内容区 */}
          <main className="flex-1 min-w-0">
            {/* 文章头部信息 */}
            <header className="mb-10 pb-8 border-b border-slate-200/60">
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full border border-indigo-100 flex items-center gap-1">
                  <Hash className="w-3 h-3" />
                  文档中心
                </span>
                <ChevronRight className="w-3 h-3 text-slate-300" />
                <span className="text-xs font-medium text-slate-500">知识库</span>
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center text-indigo-600 border border-indigo-50">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">贡献者</div>
                    <div className="font-medium text-slate-700">AI 协作小组</div>
                  </div>
                </div>
                
                <div className="h-8 w-px bg-slate-200"></div>

                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{post.date || '2024-01-04'}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400" />
                  <span>预计阅读 5 分钟</span>
                </div>
              </div>
            </header>
            
            {/* 正文渲染 */}
            <article className="prose prose-slate prose-lg max-w-none prose-headings:scroll-mt-24">
              <ReactMarkdown
                rehypePlugins={[
                  rehypeSlug,
                  [rehypeAutolinkHeadings, { behavior: 'wrap' }]
                ]}
                components={{
                   // 自定义组件渲染，增强中文体验
                   blockquote: ({children}) => (
                     <div className="flex gap-4 my-8 p-6 bg-slate-50 rounded-xl border-l-4 border-indigo-500 shadow-sm">
                       <div className="text-indigo-500 pt-1">❝</div>
                       <div className="text-slate-600 italic leading-7">{children}</div>
                     </div>
                   ),
                   table: ({children}) => (
                     <div className="overflow-x-auto my-8 rounded-lg border border-slate-200 shadow-sm">
                       <table className="min-w-full divide-y divide-slate-200 text-sm">
                         {children}
                       </table>
                     </div>
                   ),
                   thead: ({children}) => (
                     <thead className="bg-slate-50 text-slate-700 font-semibold text-left">
                       {children}
                     </thead>
                   ),
                   th: ({children}) => (
                     <th className="px-6 py-3 tracking-wider uppercase text-xs">{children}</th>
                   ),
                   td: ({children}) => (
                     <td className="px-6 py-4 whitespace-nowrap text-slate-600 border-t border-slate-100">{children}</td>
                   ),
                   code: ({node, inline, className, children, ...props}: any) => {
                      const match = /language-(\w+)/.exec(className || '')
                      return !inline && match ? (
                        <div className="relative group">
                          <div className="absolute top-0 right-0 px-3 py-1 text-xs text-slate-400 font-mono bg-slate-800 rounded-bl-lg rounded-tr-lg border-b border-l border-slate-700">
                            {match[1]}
                          </div>
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </div>
                      ) : (
                        <code className="bg-slate-100 text-indigo-600 px-1.5 py-0.5 rounded font-mono text-[0.9em] border border-slate-200" {...props}>
                          {children}
                        </code>
                      )
                   }
                }}
              >
                {post.content}
              </ReactMarkdown>
            </article>

            {/* 底部反馈 */}
            <footer className="mt-20 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
              <p>© 2026 AI 效能工作台 · 内部资料</p>
              <div className="flex gap-6">
                <button className="hover:text-indigo-600 transition-colors">勘误反馈</button>
                <button className="hover:text-indigo-600 transition-colors">编辑此页</button>
              </div>
            </footer>
          </main>

          {/* 右侧悬浮目录 (TOC) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Hash className="w-3 h-3 text-indigo-500" />
                本页目录
              </h4>
              <nav className="border-l border-slate-200 pl-4 space-y-3">
                {headings.length > 0 ? headings.map((h, index) => (
                  <a 
                    key={index} 
                    href={`#${h.id}`}
                    className={`block text-sm transition-colors hover:text-indigo-600 ${
                      h.level === 3 ? 'pl-4 text-slate-400 font-normal' : 'text-slate-600 font-medium'
                    }`}
                  >
                    {h.text}
                  </a>
                )) : (
                  <p className="text-xs text-slate-400 italic">本文暂无章节导航</p>
                )}
              </nav>

              {/* 快速操作卡片 */}
              <div className="mt-8 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <h5 className="text-xs font-bold text-indigo-900 mb-2">需要 AI 协助？</h5>
                <p className="text-xs text-indigo-700/80 mb-3 leading-relaxed">
                  将本文档作为 Context 发送给 Claude 或 Gemini 以获得针对性建议。
                </p>
                <button className="w-full py-1.5 bg-white border border-indigo-200 text-indigo-600 text-xs font-bold rounded shadow-sm hover:shadow-md transition-all">
                  复制文档链接
                </button>
              </div>
            </div>
          </aside>

        </div>
      </div>
    );
  } catch (e) {
    console.error(e);
    return notFound();
  }
}