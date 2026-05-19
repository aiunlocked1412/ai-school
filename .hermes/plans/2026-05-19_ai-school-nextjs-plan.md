# Plan: AI School - Next.js Thai AI Tutorial Blog

## Goal
สร้างเว็บไซต์บล็อกสอนการใช้ AI ภาษาไทยเต็มรูปแบบ ด้วย Next.js ที่:
- SEO ดีที่สุด (Core Web Vitals, metadata, sitemap, structured data)
- ดีไซน์สวยงาม โทนสีสบายตา (soft pastel, eye-friendly)
- รองรับเนื้อหาบล็อกคุณภาพสูง (MDX)
- โหลดเร็วและเป็นมิตรกับผู้ใช้ไทย

## Current Context
- โฟลเดอร์โปรเจค: `/Users/p1m5/dev-2026/ai-school` (ว่างเปล่า)
- ต้องการเว็บแนวบล็อกสอน AI (Prompt Engineering, Tools, Workflow, Case Studies)
- ภาษาไทยเป็นหลัก + ภาษาอังกฤษบางส่วน
- เน้นความสวยงามและอ่านง่าย

## Proposed Approach
ใช้ Next.js 15 (App Router) + Tailwind CSS + MDX + Contentlayer หรือ built-in
- Static Site Generation (SSG) + ISR สำหรับบล็อกโพสต์
- SEO-first: next-seo, metadata API, JSON-LD, sitemap.xml, robots.txt
- ดีไซน์: Tailwind + shadcn/ui หรือ custom components ด้วยโทนสี soft (เช่น #F8F1E3 background, #2C3E50 text, accent soft teal/green)
- Responsive + Mobile-first
- Dark/Light mode (optional, เริ่มด้วย light soft tone)
- Search, Categories, Tags, Related posts

## Step-by-Step Implementation Plan

1. **Initialize Next.js Project**
   - `npx create-next-app@latest . --yes`
   - ตั้งค่า TypeScript, Tailwind, ESLint, App Router

2. **Project Structure**
   ```
   ai-school/
   ├── app/
   │   ├── layout.tsx
   │   ├── page.tsx (Home)
   │   ├── blog/
   │   │   ├── page.tsx (Blog list)
   │   │   └── [slug]/page.tsx (Post)
   │   ├── about/
   │   └── api/
   ├── components/
   │   ├── Navbar.tsx
   │   ├── Footer.tsx
   │   ├── BlogCard.tsx
   │   └── SEO.tsx
   ├── content/
   │   └── blog/ (MDX files)
   ├── lib/
   │   └── mdx.ts
   ├── public/
   └── styles/
   ```

3. **SEO Optimization (สำคัญที่สุด)**
   - ใช้ `metadata` API ใน layout และแต่ละ page
   - สร้าง dynamic metadata สำหรับแต่ละโพสต์
   - เพิ่ม sitemap.ts และ robots.ts
   - JSON-LD สำหรับ Article, BlogPosting
   - Open Graph + Twitter Card
   - Image optimization (next/image)
   - Core Web Vitals: lazy load, font optimization, proper heading structure

4. **Design System - โทนสีสบายตา**
   - Primary: Soft Teal (#4ECDC4)
   - Secondary: Warm Beige (#F7F3E9)
   - Text: Dark Navy (#1A2A3A)
   - Accent: Soft Green / Lavender
   - Typography: Inter + Thai font (เช่น Noto Sans Thai หรือ IBM Plex Sans Thai)
   - Card, button, heading ที่อ่านง่าย

5. **Blog System**
   - ใช้ MDX สำหรับโพสต์ (รองรับ component ใน markdown)
   - Contentlayer หรือ fs + gray-matter สำหรับ parse frontmatter
   - หมวดหมู่: Prompt Engineering, AI Tools, Workflow, Case Study, Tips
   - Pagination หรือ Infinite scroll
   - Search ด้วย fuse.js หรือ built-in

6. **Content Strategy**
   - เริ่มด้วย 5-6 โพสต์ตัวอย่าง
   - แต่ละโพสต์มี: Title, Description, Cover Image, Reading time, Tags
   - Structured data ครบ

7. **Additional Features**
   - Navbar + Mobile menu
   - Footer กับ newsletter (optional)
   - Table of Contents สำหรับโพสต์ยาว
   - Share buttons
   - Related posts

8. **Performance & Deployment**
   - Vercel deployment (auto)
   - Analytics (Vercel หรือ Plausible)
   - Lighthouse score เป้าหมาย 95+

## Files Likely to Change / Create
- app/layout.tsx (metadata + fonts + providers)
- app/page.tsx (Hero + Featured posts)
- app/blog/page.tsx
- app/blog/[slug]/page.tsx
- components/ (หลายตัว)
- lib/mdx.ts หรือ contentlayer.config.ts
- content/blog/*.mdx
- tailwind.config.ts (custom colors + Thai font)

## Validation & Testing
- หลัง setup: `npm run build` และเช็ค errors
- ใช้ Lighthouse / PageSpeed Insights
- ตรวจสอบ SEO ด้วย Rich Results Test
- ตรวจสอบ accessibility (contrast ratio)

## Risks & Tradeoffs
- MDX vs pure Markdown: MDX ยืดหยุ่นกว่าแต่ซับซ้อนนิดหน่อย
- Contentlayer: ดีแต่ต้อง maintain config
- เริ่มด้วย Tailwind + custom components ก่อน (ง่ายกว่า shadcn)

## Open Questions
- ต้องการใช้ Contentlayer หรือจัดการ MDX เอง?
- มีรูปภาพ/asset ไหม หรือใช้ placeholder ก่อน?
- ต้องการระบบ comment หรือไม่?

## Next Action หลัง Plan นี้
รอผู้ใช้ approve หรือบอกให้เริ่ม implement ตามขั้นตอน

---
*Plan created by น้องแนน | 2026-05-19*