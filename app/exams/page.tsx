export default function ExamsPage() {
    const exams = [
        { id: 1, title: "A-Level คณิตศาสตร์ประยุกต์ 1 (ปี 67)", year: 2567, status: "ยังไม่ทำ" },
        { id: 2, title: "A-Level คณิตศาสตร์ประยุกต์ 1 (ปี 66)", year: 2566, status: "ยังไม่ทำ" },
        { id: 3, title: "A-Level คณิตศาสตร์ประยุกต์ 1 (ปี 65 - เดิมคือวิชาสามัญ)", year: 2565, status: "ยังไม่ทำ" },
        { id: 4, title: "วิชาสามัญ คณิตศาสตร์ 1 (ปี 64)", year: 2564, status: "ทำแล้ว", score: "145/300" },
        { id: 5, title: "วิชาสามัญ คณิตศาสตร์ 1 (ปี 63)", year: 2563, status: "ยังไม่ทำ" },
        { id: 6, title: "วิชาสามัญ คณิตศาสตร์ 1 (ปี 62)", year: 2562, status: "ยังไม่ทำ" },
        { id: 7, title: "วิชาสามัญ คณิตศาสตร์ 1 (ปี 61)", year: 2561, status: "ยังไม่ทำ" },
    ];

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="mb-10">
                <h1 className="text-3xl font-bold">คลังข้อสอบเก่า</h1>
                <p className="text-zinc-500">ฝึกทำข้อสอบเก่าเสมือนจริงเพื่อจำลองสถานการณ์สอบ</p>
            </div>

            <div className="space-y-4">
                {exams.map((exam) => (
                    <div key={exam.id} className="glass-card flex items-center justify-between p-6 transition-all hover:border-primary/50">
                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-accent/10 p-3 text-accent">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M12 18v-6"></path><path d="M8 15h8"></path></svg>
                            </div>
                            <div>
                                <h3 className="font-bold">{exam.title}</h3>
                                <p className="text-sm text-zinc-500">ปีการศึกษา {exam.year}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            {exam.score && (
                                <div className="text-right">
                                    <p className="text-xs text-zinc-500 uppercase tracking-wider">คะแนน</p>
                                    <p className="font-mono font-bold text-primary">{exam.score}</p>
                                </div>
                            )}
                            <button
                                className={`rounded-lg px-6 py-2 text-sm font-bold transition-colors ${exam.status === "ยังไม่ทำ"
                                    ? "bg-primary text-white hover:bg-primary/90"
                                    : "bg-secondary text-foreground hover:bg-secondary/80"
                                    }`}
                            >
                                {exam.status === "ยังไม่ทำ" ? "เริ่มทำข้อสอบ" : "ดูผลวิเคราะห์"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
