import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TuturKub - ติวคณิตสอบเข้ามหาลัย",
  description: "เตรียมสอบคณิตศาสตร์ A-Level พร้อมติวเตอร์ AI 'Gear'",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="antialiased">
        <header className="sticky top-0 z-50 w-full border-b border-card-border bg-background/80 backdrop-blur-md">
          <div className="container mx-auto flex h-16 items-center justify-between px-6">
            <Link href="/" className="text-2xl font-bold tracking-tight text-primary">
              TuturKub
            </Link>
            <nav className="hidden space-x-2 md:flex">
              <Link href="/chapters" className="nav-link">บทเรียน</Link>
              <Link href="/exams" className="nav-link">คลังข้อสอบ</Link>
              <Link href="/dashboard" className="nav-link">แดชบอร์ด</Link>
              <Link href="/notebook" className="nav-link text-zinc-500">สมุดโน้ต</Link>
              <Link href="/ai-gear" className="nav-link text-accent">คุยกับ Gear</Link>
            </nav>
            <div className="md:hidden">
              {/* Mobile Menu Placeholder */}
              <button className="p-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
            </div>
          </div>
        </header>
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>
        <footer className="border-t border-card-border py-8 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} TuturKub. All rights reserved.
        </footer>
      </body>
    </html>
  );
}

