import Link from 'next/link';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost({ params }: PostPageProps) {
  const { slug } = await params;

  // Demo content - in real project would load from MDX
  const post = {
    title: "Prompt Engineering 101: วิธีเขียน Prompt ให้ AI เก่งขึ้น 10 เท่า",
    date: "19 พฤษภาคม 2026",
    category: "Prompt Engineering",
    readTime: "12 นาที",
    content: `
      <p class="lead">การเขียน Prompt ที่ดีคือทักษะสำคัญที่สุดในการใช้ AI ให้มีประสิทธิภาพสูงสุด</p>
      
      <h2>ทำไม Prompt ถึงสำคัญ?</h2>
      <p>AI อย่าง ChatGPT หรือ Claude เป็นเพียงเครื่องมือ ถ้าเราไม่รู้จักสั่งงานอย่างถูกต้อง ผลลัพธ์ที่ได้ก็จะไม่ดีเท่าที่ควร</p>
      
      <h2>เทคนิคการเขียน Prompt ที่ดี</h2>
      <ul>
        <li><strong>ระบุบทบาทให้ชัดเจน</strong> เช่น "คุณคือผู้เชี่ยวชาญด้านการตลาด"</li>
        <li><strong>กำหนดโครงสร้างผลลัพธ์</strong> เช่น "ตอบในรูปแบบหัวข้อ 3 ข้อ"</li>
        <li><strong>ให้ตัวอย่าง</strong> (Few-shot prompting)</li>
        <li><strong>ขอเหตุผล</strong> (Chain of Thought)</li>
      </ul>

      <h2>ตัวอย่าง Prompt ที่ดี</h2>
      <pre class="bg-[#F8F5F0] p-4 rounded-xl text-sm overflow-auto">คุณคือที่ปรึกษาด้านการเขียนโปรแกรมที่มีประสบการณ์ 10 ปี
ช่วยอธิบายแนวคิดเรื่อง "State Management" ใน React
โดยใช้ภาษาง่ายๆ และยกตัวอย่างโค้ดสั้นๆ</pre>

      <p class="mt-6">การฝึกเขียน Prompt อย่างต่อเนื่องจะทำให้คุณได้ผลลัพธ์จาก AI ที่ดีขึ้นเรื่อยๆ</p>
    `,
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/blog" className="text-sm text-[#4ECDC4] hover:underline mb-6 inline-block">
        ← กลับไปหน้าบทความ
      </Link>

      <div className="flex items-center gap-3 text-sm mb-4">
        <span className="px-3 py-1 bg-[#FFF8E7] rounded-full text-[#5C6B7A]">{post.category}</span>
        <span className="text-[#5C6B7A]">• {post.readTime}</span>
      </div>

      <h1 className="text-4xl font-semibold tracking-tight leading-tight mb-4">
        {post.title}
      </h1>

      <div className="text-[#5C6B7A] mb-10">{post.date}</div>

      <article 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-16 pt-8 border-t border-[#E8E4DC]">
        <Link href="/blog" className="text-[#4ECDC4] hover:underline">
          ← อ่านบทความอื่นๆ
        </Link>
      </div>
    </div>
  );
}
