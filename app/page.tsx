import Link from "next/link";

export default function Home() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div className="mx-auto max-w-2xl py-24 sm:py-32 lg:py-48">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            เก่งคณิตศาสตร์ สอบติดมหาลัยในฝัน
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            ติวเข้มทุกบท พร้อมคลังข้อสอบเก่า และผู้ช่วย AI "Gear" ที่จะคอยไขข้อสงสัยให้คุณตลอด 24 ชั่วโมง
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/chapters"
              className="rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all scale-100 hover:scale-105"
            >
              เริ่มเรียนเลย
            </Link>
            <Link href="/ai-gear" className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors">
              คุยกับ Gear <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-primary/10 p-3 text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M8 7h6"></path><path d="M8 11h8"></path></svg>
            </div>
            <h3 className="text-xl font-bold">สรุปทุกบทเรียน</h3>
            <p className="mt-2 text-zinc-500">เนื้อหาครบถ้วนตั้งแต่พื้นฐานจนถึงระดับแอดวานซ์</p>
          </div>
          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-accent/10 p-3 text-accent">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M12 18v-6"></path><path d="M8 15h8"></path></svg>
            </div>
            <h3 className="text-xl font-bold">คลังข้อสอบเก่า</h3>
            <p className="mt-2 text-zinc-500">ฝึกทำข้อสอบเก่าเสมือนจริง พร้อมเฉลยละเอียด</p>
          </div>
          <div className="glass-card p-8 flex flex-col items-center text-center">
            <div className="mb-4 rounded-full bg-green-500/10 p-3 text-green-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"></path><circle cx="17" cy="7" r="5"></circle></svg>
            </div>
            <h3 className="text-xl font-bold">AI Tutor "Gear"</h3>
            <p className="mt-2 text-zinc-500">สงสัยตรงไหน ถาม Gear ได้ทันที ตอบลึกทุกรายละเอียด</p>
          </div>
        </div>
      </div>
    </div>
  );
}

