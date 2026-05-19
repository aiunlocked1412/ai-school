'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E8E4DC]">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#4ECDC4] flex items-center justify-center">
            <span className="text-white font-semibold text-lg">A</span>
          </div>
          <span className="font-semibold text-xl tracking-tight">AI School</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/blog" className="hover:text-[#4ECDC4] transition-colors">บทความทั้งหมด</Link>
          <Link href="/#categories" className="hover:text-[#4ECDC4] transition-colors">หมวดหมู่</Link>
          <Link href="/about" className="hover:text-[#4ECDC4] transition-colors">เกี่ยวกับเรา</Link>
        </div>

        <Link 
          href="/blog" 
          className="hidden md:block px-5 py-2 rounded-full bg-[#4ECDC4] text-white text-sm font-medium hover:bg-[#3AB5AC] transition-colors"
        >
          เริ่มเรียนเลย
        </Link>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          <div className="space-y-1">
            <div className="w-5 h-0.5 bg-[#1F2A3A]"></div>
            <div className="w-5 h-0.5 bg-[#1F2A3A]"></div>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-[#E8E4DC] bg-[#F8F5F0] px-6 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link href="/blog" className="py-1">บทความทั้งหมด</Link>
          <Link href="/#categories" className="py-1">หมวดหมู่</Link>
          <Link href="/about" className="py-1">เกี่ยวกับเรา</Link>
          <Link href="/blog" className="mt-2 px-5 py-2.5 rounded-full bg-[#4ECDC4] text-white text-center">
            เริ่มเรียนเลย
          </Link>
        </div>
      )}
    </nav>
  );
}
