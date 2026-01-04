import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export interface Post {
  slug: string;
  title: string;
  date?: string;
  content: string;
  [key: string]: any;
}

export function getPostSlugs() {
  if (!fs.existsSync(contentDirectory)) return [];
  return fs.readdirSync(contentDirectory).filter(file => file.endsWith('.md'));
}

export function getPostBySlug(slug: string): Post {
  const decodedSlug = decodeURIComponent(slug);
  const realSlug = decodedSlug.replace(/\.md$/, '');
  const fullPath = path.join(contentDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  // 如果没有 title，尝试从内容中提取第一个 H1
  let title = data.title;
  if (!title) {
    const match = content.match(/^#\s+(.*)/m);
    title = match ? match[1] : realSlug;
  }

  return {
    slug: realSlug,
    title,
    content,
    ...data,
  };
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .sort((post1, post2) => {
      if (post1.date && post2.date) {
        return post1.date > post2.date ? -1 : 1;
      }
      return 0;
    });
  return posts;
}
