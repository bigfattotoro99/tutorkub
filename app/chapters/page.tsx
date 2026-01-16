import Link from "next/link";

const chapters = [
    { id: 1, title: "เซต (Set)", progress: 100, lessons: 12 },
    { id: 2, title: "ตรรกศาสตร์ (Logic)", progress: 80, lessons: 15 },
    { id: 3, title: "จำนวนจริง (Real Numbers)", progress: 45, lessons: 20 },
    { id: 4, title: "ฟังก์ชันและกราฟ (Functions & Graphs)", progress: 0, lessons: 18 },
    { id: 5, title: "เรขาคณิตวิเคราะห์ (Analytic Geometry)", progress: 0, lessons: 25 },
    { id: 6, title: "ตรีโกณมิติ (Trigonometry)", progress: 0, lessons: 30 },
    { id: 7, title: "เอกซ์โพเนนเชียลและลอการิทึม (Exp & Log)", progress: 0, lessons: 12 },
    { id: 8, title: "แคลคูลัส (Calculus)", progress: 0, lessons: 40 },
    { id: 9, title: "สถิติและลำดับอนุกรม (Stats & Series)", progress: 0, lessons: 35 },
];

export default function ChaptersPage() {
    return (
        <div className="container mx-auto px-6 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-bold">บทเรียนทั้งหมด</h1>
                <p className="text-zinc-500">เลือกบทเรียนที่ต้องการเริ่มติวได้เลย</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {chapters.map((chapter) => (
                    <div key={chapter.id} className="glass-card overflow-hidden transition-all hover:shadow-lg">
                        <div className="p-6">
                            <h2 className="text-xl font-bold">{chapter.title}</h2>
                            <p className="mt-1 text-sm text-zinc-500">{chapter.lessons} บทเรียนย่อย</p>

                            <div className="mt-6">
                                <div className="flex items-center justify-between text-xs font-medium mb-1">
                                    <span>ความคืบหน้า</span>
                                    <span>{chapter.progress}%</span>
                                </div>
                                <div className="h-2 w-full rounded-full bg-secondary">
                                    <div
                                        className="h-full rounded-full bg-primary transition-all duration-500"
                                        style={{ width: `${chapter.progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <Link
                                    href={`/chapters/${chapter.id}`}
                                    className="rounded-lg bg-primary/10 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                                >
                                    เริ่มเรียน
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
