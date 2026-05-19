import type { Metadata } from "next";
import { Noto_Sans_Thai, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AI School | สอนใช้ AI ภาษาไทย",
    template: "%s | AI School",
  },
  description: "เว็บสอนใช้ AI อย่างเข้าใจง่าย ด้วยภาษาไทย สอน Prompt Engineering, เครื่องมือ AI และ Workflow จริงจัง",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "AI School - สอนใช้ AI ภาษาไทย",
    description: "เรียนรู้การใช้ AI อย่างมีประสิทธิภาพ ด้วยบทความคุณภาพสูง ภาษาไทยล้วน",
    images: [{ url: "/og-image.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${notoSansThai.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F5F0] text-[#1F2A3A]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
