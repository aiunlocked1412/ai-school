import BlogCard from '../components/BlogCard';

const allPosts = [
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
  {
    slug: "chatgpt-vs-claude",
    title: "เปรียบเทียบ ChatGPT กับ Claude: ใช้ตัวไหนดีกว่าในปี 2026",
    excerpt: "วิเคราะห์จุดเด่นจุดด้อยของทั้งสองโมเดลยอดนิยม เพื่อเลือกใช้ให้เหมาะสม",
    date: "15 พ.ค. 2026",
    category: "AI Tools",
    readTime: "14 นาที",
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-10">
        <div className="text-sm text-[#4ECDC4] font-medium">BLOG</div>
        <h1 className="text-4xl font-semibold tracking-tight mt-1">บทความทั้งหมด</h1>
        <p className="text-[#5C6B7A] mt-2">เรียนรู้การใช้ AI ผ่านบทความที่เขียนอย่างพิถีพิถัน</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {allPosts.map((post) => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </div>
  );
}
