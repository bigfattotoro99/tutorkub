"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function DashboardPage() {
    const [progress, setProgress] = useState<Record<string, number>>({});

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('tuturkub_progress') || '{}');
        setProgress(saved);
    }, []);

    const totalPossible = 900; // 9 chapters * 100%
    const currentTotal = Object.values(progress).reduce((a, b) => a + b, 0);
    const overallPercentage = Math.round((currentTotal / totalPossible) * 100);

    const chapters = [
        { id: "1", title: "เซต (Set)" },
        { id: "2", title: "ตรรกศาสตร์ (Logic)" },
        { id: "3", title: "จำนวนจริง (Real Numbers)" },
        { id: "4", title: "ฟังก์ชัน (Functions)" },
        { id: "8", title: "แคลคูลัส (Calculus)" },
    ];

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-10">แดชบอร์ดการเรียน</h1>

            <div className="grid gap-8 lg:grid-cols-3">
                <div className="glass-card p-8 lg:col-span-2">
                    <h2 className="text-xl font-bold mb-6">ภาพรวมความคืบหน้า</h2>
                    <div className="flex items-end gap-4 mb-8">
                        <span className="text-6xl font-black text-primary">{overallPercentage}%</span>
                        <span className="text-zinc-500 mb-2">สู่ความสำเร็จ A-Level</span>
                    </div>
                    <div className="h-4 w-full rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${overallPercentage}%` }} />
                    </div>

                    <div className="mt-12 space-y-6">
                        <h3 className="font-bold">รายบทเรียน</h3>
                        {chapters.map((chapter) => (
                            <div key={chapter.id} className="flex items-center justify-between">
                                <span className="font-medium text-sm">{chapter.title}</span>
                                <div className="flex items-center gap-4 flex-1 max-w-[60%] px-8">
                                    <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                                        <div className="h-full bg-accent" style={{ width: `${progress[chapter.id] || 0}%` }} />
                                    </div>
                                    <span className="text-xs font-bold w-10">{progress[chapter.id] || 0}%</span>
                                </div>
                                <Link href={`/chapters/${chapter.id}`} className="text-xs font-bold text-primary hover:underline">เรียนต่อ</Link>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-8 border-accent/20 bg-accent/5">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="m17 7-5 5-5-5"></path></svg>
                            จุดที่ควรเน้น (Weak Spots)
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6 font-medium">
                            วิเคราะห์จากคะแนนแบบฝึกหัดที่ผ่านมา:
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm">
                                <span className="h-2 w-2 rounded-full bg-red-500"></span>
                                การหาเพาเวอร์เซต (เซต)
                            </li>
                            <li className="flex items-center gap-2 text-sm">
                                <span className="h-2 w-2 rounded-full bg-red-500"></span>
                                การดิฟฟังก์ชันประกอบ (แคลคูลัส)
                            </li>
                        </ul>
                        <button className="mt-8 w-full rounded-xl bg-accent py-3 text-sm font-bold text-white">
                            สร้างแผนติวเร่งด่วน
                        </button>
                    </div>

                    <div className="glass-card p-8">
                        <h3 className="font-bold mb-4">ตารางสอบ A-Level</h3>
                        <div className="text-sm space-y-2">
                            <p className="flex justify-between"><span>สมัครสอบ:</span> <span className="font-bold text-primary">ก.พ. 2569</span></p>
                            <p className="flex justify-between"><span>วันสอบจริง:</span> <span className="font-bold text-red-500">มี.ค. 2569</span></p>
                            <div className="mt-4 text-center">
                                <p className="text-xs text-zinc-500 mb-1">เหลือเวลาอีก</p>
                                <p className="text-2xl font-black">45 วัน</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
