import Link from 'next/link';
import BlogCard from './components/BlogCard';

const featuredPosts = [
  {
    slug: "prompt-engineering-101",
    title: "Prompt Engineering 101: วิธีเขียน Prompt ให้ AI เก่งขึ้น 10 เท่า",
    excerpt: "เทคนิคพื้นฐานที่ทุกคนควรรู้ในการเขียน Prompt เพื่อให้ได้ผลลัพธ์ที่ดีที่สุดจาก AI",
    date: "19 พ.ค. 2026",
    category: "Prompt Engineering",
    readTime: "12 นาที",
  },
  {
    slug: "best-ai-tools-2026",
    title: "เครื่องมือ AI ที่คนไทยควรรู้ในปี 2026",
    excerpt: "รวมเครื่องมือ AI ที่ใช้งานง่ายและมีประสิทธิภาพสูงสุดสำหรับการทำงานและการเรียนรู้",
    date: "18 พ.ค. 2026",
    category: "AI Tools",
    readTime: "15 นาที",
  },
  {
    slug: "ai-workflow-daily",
    title: "Workflow การใช้ AI ในชีวิตประจำวันของนักเขียนและนักพัฒนา",
    excerpt: "วิธีนำ AI มาช่วยเพิ่ม productivity โดยไม่เสียความคิดสร้างสรรค์",
    date: "17 พ.ค. 2026",
    category: "Workflow",
    readTime: "10 นาที",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block px-4 py-1 rounded-full bg-white text-sm mb-6 border border-[#E8E4DC]">
          สอนใช้ AI ด้วยภาษาไทยอย่างเข้าใจง่าย
        </div>
        
        <h1 className="text-5xl md:text-6xl font-semibold tracking-tighter leading-none mb-6">
          เรียนรู้การใช้ AI<br />อย่างมีประสิทธิภาพ
        </h1>
        
        <p className="max-w-lg mx-auto text-xl text-[#5C6B7A] mb-10">
          บทความคุณภาพสูง สอน Prompt, เครื่องมือ และ Workflow<br />ที่ใช้ได้จริงในชีวิตประจำวัน
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/blog" 
            className="px-8 py-3.5 rounded-full bg-[#4ECDC4] text-white font-medium hover:bg-[#3AB5AC] transition-colors"
          >
            อ่านบทความทั้งหมด
          </Link>
          <Link 
            href="#categories" 
            className="px-8 py-3.5 rounded-full border border-[#E8E4DC] hover:bg-white transition-colors"
          >
            สำรวจหมวดหมู่
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-sm text-[#4ECDC4] font-medium mb-1">FEATURED</div>
            <h2 className="text-3xl font-semibold tracking-tight">บทความแนะนำ</h2>
          </div>
          <Link href="/blog" className="text-sm text-[#4ECDC4] hover:underline">ดูทั้งหมด →</Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="bg-white border-y border-[#E8E4DC] py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <div className="text-sm text-[#4ECDC4] font-medium mb-2">EXPLORE</div>
            <h2 className="text-3xl font-semibold tracking-tight">หมวดหมู่บทความ</h2>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Prompt Engineering", count: 24 },
              { name: "AI Tools", count: 18 },
              { name: "Workflow & Productivity", count: 15 },
              { name: "Case Studies", count: 12 },
            ].map((cat, i) => (
              <Link 
                key={i}
                href={`/blog?category=${cat.name}`}
                className="group p-6 rounded-2xl border border-[#E8E4DC] hover:border-[#4ECDC4] transition-colors"
              >
                <div className="font-medium text-lg mb-1 group-hover:text-[#4ECDC4]">{cat.name}</div>
                <div className="text-sm text-[#5C6B7A]">{cat.count} บทความ</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Learn Here */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-semibold tracking-tight mb-4">ทำไมต้องเรียนที่ AI School?</h2>
        <p className="text-[#5C6B7A] text-lg max-w-md mx-auto">
          เราเน้นการสอนที่เข้าใจง่าย ใช้ได้จริง และอัพเดทตามเทรนด์ AI ล่าสุด
        </p>
      </section>
    </div>
  );
}
