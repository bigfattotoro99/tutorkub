"use client";

import { useState } from "react";
import Link from "next/link";
import MathRenderer from "../components/MathRenderer";

export default function NotebookPage() {
    const [notes, setNotes] = useState([
        { id: 1, topic: "สูตรดิฟพื้นฐาน", content: "\\frac{d}{dx} x^n = nx^{n-1}", chapter: "แคลคูลัส" },
        { id: 2, topic: "จำนวนสมาชิกของเซต", content: "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)", chapter: "เซต" }
    ]);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <h1 className="text-3xl font-bold">สมุดโน้ตส่วนตัว</h1>
                    <p className="text-zinc-500">รวมเนื้อหาและสูตรที่คุณบันทึกไว้ทบทวน</p>
                </div>
                <button className="rounded-xl border border-primary px-6 py-2 text-sm font-bold text-primary hover:bg-primary hover:text-white transition-all">
                    + เพิ่มโน้ตใหม่
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {notes.map((note) => (
                    <div key={note.id} className="glass-card p-6 flex flex-col justify-between border-l-4 border-l-primary">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">{note.chapter}</span>
                                <button className="text-red-300 hover:text-red-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                                </button>
                            </div>
                            <h3 className="font-bold mb-4">{note.topic}</h3>
                            <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-900 text-center mb-6">
                                <MathRenderer formula={note.content} displayMode={true} />
                            </div>
                        </div>
                        <Link href={`/chapters/1`} className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
                            ทบทวนบทนี้ <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                        </Link>
                    </div>
                ))}

                <div className="glass-card border-dashed p-6 flex items-center justify-center min-h-[200px] group cursor-pointer hover:border-primary transition-colors">
                    <div className="text-center group-hover:text-primary transition-colors">
                        <svg className="mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                        <p className="font-bold">เพิ่มสูตรที่คุณลืมบ่อย</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
