import { getPostBySlug, getPostSlugs } from '@/lib/markdown';
import ReactMarkdown from 'react-markdown';
import { notFound } from 'next/navigation';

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
    
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 w-full">
        <header className="mb-12 border-b pb-8">
          <div className="flex items-center gap-2 mb-6">
            <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-full border border-blue-100 uppercase tracking-wider">
              Collaboration Doc
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tight mb-6">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <span className="font-medium">AI Editor</span>
            </div>
            <span>•</span>
            {post.date ? (
              <span>Updated on {post.date}</span>
            ) : (
              <span>Documentation Version 1.0</span>
            )}
          </div>
        </header>
        
        <article className="prose prose-blue lg:prose-lg max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </article>

        <footer className="mt-20 pt-8 border-t border-gray-100 flex justify-between items-center text-sm text-gray-400">
          <p>© 2024 AI 协作备忘录项目组</p>
          <div className="flex gap-4">
            <span className="hover:text-blue-600 cursor-pointer">反馈问题</span>
            <span className="hover:text-blue-600 cursor-pointer">贡献指南</span>
          </div>
        </footer>
      </div>
    );
  } catch (e) {
    console.error(e);
    return notFound();
  }
}
