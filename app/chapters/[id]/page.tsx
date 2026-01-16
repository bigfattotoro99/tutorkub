import Link from "next/link";
import MathRenderer from "../../components/MathRenderer";

const chapterData: Record<string, any> = {
    "1": {
        title: "เซต (Sets)",
        subtitle: "เนื้อหาละเอียดตามหลักสูตร สสวท. (ฉบับปรับปรุง 2560)",
        sheetLink: "#",
        videoLinks: [
            { title: "สรุปเซตทั้งบทใน 30 นาที", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
            { title: "ตะลุยโจทย์เซต A-Level", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        content: [
            {
                topic: "1.1 เซตและสมาชิก",
                text: "ในวิชาคณิตศาสตร์ เราใช้คำว่า 'เซต' (Set) เพื่อกล่าวถึงกลุ่มของสิ่งต่างๆ และเมื่อกล่าวถึงกลุ่มใดแล้ว จะต้องทราบได้อย่างแน่นอนว่าสิ่งใดอยู่ในกลุ่มนั้น และสิ่งใดไม่อยู่ในกลุ่มนั้น เราเรียกสิ่งที่อยู่ในเซตว่า 'สมาชิก' (Member or Element).",
                formula: "A = \\{x \\mid x \\in \\mathbb{I}^+ \\text{ และ } x < 5\\}"
            },
            {
                topic: "1.2 สับเซตและเพาเวอร์เซต",
                text: "เซต A เป็นสับเซตของเซต B (A ⊆ B) ก็ต่อเมื่อสมาชิกทุกตัวของ A เป็นสมาชิกของ B. เพาเวอร์เซตของ A (P(A)) คือเซตที่ประกอบด้วยสับเซตทั้งหมดของ A.",
                formula: "n(P(A)) = 2^{n(A)}"
            },
            {
                topic: "1.3 การดำเนินการระหว่างเซต",
                text: "1. ยูเนียน (A ∪ B)\n2. อินเตอร์เซกชัน (A ∩ B)\n3. ผลต่าง (A - B)\n4. คอมพลีเมนต์ (A')\n\nการคำนวณจำนวนสมาชิกของเซตจำกัด (Inclusion-Exclusion Principle):",
                formula: "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)"
            }
        ]
    },
    "8": {
        title: "แคลคูลัส (Calculus)",
        subtitle: "เจาะลึกเนื้อหาแคลคูลัส A-Level พร้อมเทคนิคการทำโจทย์",
        sheetLink: "#",
        videoLinks: [
            { title: "แคลคูลัสเบื้องต้น: ลิมิตและความต่อเนื่อง", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
            { title: "สรุปสูตรดิฟและอินทิเกรต", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" }
        ],
        content: [
            {
                topic: "8.1 ลิมิตและความต่อเนื่อง",
                text: "ลิมิตของ f(x) เมื่อ x เข้าใกล้ a จะมีค่าเท่ากับ L ก็ต่อเมื่อลิมิตซ้ายเท่ากับลิมิตขวา.",
                formula: "\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L"
            },
            {
                topic: "8.2 การอนุพันธ์ (Differentiation)",
                text: "อนุพันธ์ของฟังก์ชันคือการหาความชันของเส้นสัมผัสกราฟ สูตรพื้นฐานที่ต้องจำให้แม่น:",
                formula: "\\frac{d}{dx} (x^n) = nx^{n-1}"
            },
            {
                topic: "8.3 การอินทิเกรต (Integration)",
                text: "การกระทำที่ตรงข้ามกับการอนุพันธ์ ใช้สำหรับหาพื้นที่ใต้กราฟ.",
                formula: "\\int x^n dx = \\frac{x^{n+1}}{n+1} + C, \\quad n \\neq -1"
            }
        ]
    }
};

export default async function ChapterDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const chapter = chapterData[id];

    if (!chapter) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-2xl font-bold">ยังไม่มีเนื้อหาสำหรับบทเรียนนี้</h1>
                <p className="mt-4 text-zinc-500">ทีมงานกำลังเร่งจัดทำเนื้อหาให้ครบถ้วนตามหลักสูตร สสวท. เร็วๆ นี้ครับ</p>
                <Link href="/chapters" className="mt-8 inline-block text-primary hover:underline">กลับไปหน้าบทเรียน</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col lg:flex-row justify-between items-start mb-12 gap-6">
                <div>
                    <Link href="/chapters" className="text-sm font-medium text-primary hover:underline">← กลับไปหน้าบทเรียน</Link>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight">{chapter.title}</h1>
                    <p className="text-lg text-zinc-500">{chapter.subtitle}</p>
                </div>
                <div className="flex gap-4">
                    <a href={chapter.sheetLink} className="flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent/20 hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        ดาวน์โหลดชีทสรุป (PDF)
                    </a>
                    <Link href={`/chapters/${id}/quiz`} className="flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 11 3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
                        ทำแบบฝึกหัดท้ายบท
                    </Link>
                </div>
            </div>

            <div className="grid gap-12 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-12">
                    {chapter.content.map((section: any, idx: number) => (
                        <section key={idx} className="glass-card p-10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <button className="text-zinc-300 hover:text-primary transition-colors" title="บันทึกลงสมุดโน้ต">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path></svg>
                                </button>
                            </div>
                            <h2 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm">{idx + 1}</span>
                                {section.topic}
                            </h2>
                            <p className="whitespace-pre-wrap leading-relaxed text-foreground/80 text-lg mb-8">{section.text}</p>
                            {section.formula && (
                                <div className="rounded-xl border border-card-border bg-slate-50 p-8 text-center dark:bg-zinc-900 shadow-inner">
                                    <div className="text-2xl">
                                        <MathRenderer formula={section.formula} displayMode={true} />
                                    </div>
                                    <p className="mt-4 text-xs text-zinc-400 uppercase tracking-widest">สูตรสำคัญประจำหัวข้อ</p>
                                </div>
                            )}
                        </section>
                    ))}
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-8">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"></path><rect x="2" y="6" width="14" height="12" rx="2"></rect></svg>
                            วิดีโอติวที่แนะนำ
                        </h3>
                        <div className="space-y-4">
                            {chapter.videoLinks.map((video: any, idx: number) => (
                                <div key={idx} className="group overflow-hidden rounded-xl border border-card-border">
                                    <div className="aspect-video w-full bg-black">
                                        <iframe
                                            className="w-full h-full"
                                            src={video.url}
                                            title={video.title}
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                    <div className="p-3 bg-white dark:bg-zinc-900 group-hover:bg-primary/5 transition-colors">
                                        <p className="text-sm font-bold truncate">{video.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass-card p-8 border-primary/20 bg-primary/5">
                        <h3 className="font-bold mb-4 text-primary">คำถามที่ Gear มักจะถูกถาม</h3>
                        <ul className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                            <li className="cursor-pointer hover:text-primary transition-colors">• เซตว่างเป็นสับเซตของทุกเซตไหม?</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">• ทำไม 0! ถึงเท่ากับ 1?</li>
                            <li className="cursor-pointer hover:text-primary transition-colors">• ดิฟผลคูณมีสูตรลัดไหม?</li>
                        </ul>
                        <Link href="/ai-gear" className="mt-6 block text-center rounded-xl bg-primary py-2 text-sm font-bold text-white">
                            ไปถาม Gear ต่อ
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
