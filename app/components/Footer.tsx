import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E8E4DC] py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-full bg-[#4ECDC4]"></div>
            <span className="font-semibold text-lg">AI School</span>
          </div>
          <p className="text-[#5C6B7A]">
            สอนใช้ AI อย่างเข้าใจง่าย<br />ด้วยภาษาไทยคุณภาพสูง
          </p>
        </div>

        <div>
          <div className="font-medium mb-3">เนื้อหา</div>
          <div className="space-y-2 text-[#5C6B7A]">
            <div>Prompt Engineering</div>
            <div>AI Tools</div>
            <div>Workflow &amp; Productivity</div>
            <div>Case Studies</div>
          </div>
        </div>

        <div>
          <div className="font-medium mb-3">ติดต่อ</div>
          <div className="text-[#5C6B7A] space-y-1">
            <div>เรียนรู้ AI อย่างมีสติ</div>
            <div className="pt-3 text-xs">© {new Date().getFullYear()} AI School</div>
            <div className="text-[10px] text-[#4ECDC4]">พัฒนาโดย aiunlock.co</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
