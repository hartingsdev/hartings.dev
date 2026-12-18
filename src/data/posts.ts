// All blog posts, newest first. Posts are Markdown files in src/pages/blog/.
interface Frontmatter { title: string; date: string; description: string }

const modules = import.meta.glob<{ url: string; frontmatter: Frontmatter }>('../pages/blog/*.md', { eager: true });

export const posts = Object.values(modules)
  .map(({ url, frontmatter }) => ({ url: url!.replace(/\/$/, ''), ...frontmatter, date: String(frontmatter.date).slice(0, 10) }))
  .sort((a, b) => b.date.localeCompare(a.date));
