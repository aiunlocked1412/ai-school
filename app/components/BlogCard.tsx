import Link from 'next/link';

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export default function BlogCard({ slug, title, excerpt, date, category, readTime }: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`} className="blog-card group block">
      <div className="bg-white rounded-2xl p-7 border border-[#E8E4DC] h-full flex flex-col">
        <div className="flex items-center gap-2 text-xs mb-4">
          <span className="px-3 py-1 rounded-full bg-[#FFF8E7] text-[#5C6B7A]">{category}</span>
          <span className="text-[#5C6B7A]">•</span>
          <span className="text-[#5C6B7A]">{readTime}</span>
        </div>

        <h3 className="text-xl font-semibold tracking-tight mb-3 group-hover:text-[#4ECDC4] transition-colors">
          {title}
        </h3>

        <p className="text-[#5C6B7A] text-[15px] leading-relaxed flex-1">
          {excerpt}
        </p>

        <div className="mt-6 text-xs text-[#5C6B7A]">
          {date}
        </div>
      </div>
    </Link>
  );
}
