"use client";

import { useState, use } from "react";
import Link from "next/link";
import MathRenderer from "../../../components/MathRenderer";

const quizData: Record<string, any> = {
    "1": [
        {
            question: "กำหนดให้ A = {1, 2, {1, 2}} ข้อใดต่อไปนี้ถูก?",
            options: ["1 ⊂ A", "{1, 2} ⊂ A", "{{1, 2}} ∈ A", "{1, 2} ∈ A"],
            answer: 3,
            explanation: "{1, 2} เป็นสมาชิกตัวหนึ่งที่อยู่ในเซต A โดยตรง ดังนั้น {1, 2} ∈ A จึงถูกต้อง"
        },
        {
            question: "ถ้า n(A) = 3 และ n(B) = 4 โดยที่ A ∩ B ≠ ∅ แล้ว n(P(A ∪ B)) ที่เป็นไปได้มากที่สุดคือเท่าใด?",
            options: ["2^7", "2^6", "2^5", "2^4"],
            answer: 1,
            explanation: "n(A ∪ B) จะมากที่สุดเมื่อ n(A ∩ B) น้อยที่สุด (คือเท่ากับ 1) ดังนั้น n(A ∪ B) = 3 + 4 - 1 = 6 (แต่ถ้าแยกกันเลยจะเยอะกว่า ทว่าโจทย์บอกอินเตอร์เซกไม่ว่าง) เอ๊ะ... ถ้าแยกกันเลย n(A ∪ B) = 7. ดังนั้นมากสุดคือ 2^7 เมื่อ n(A ∩ B) = 0? แต่โจทย์บอกไม่เท่ากับเซตว่าง ดังนั้นสับเซตอย่างน้อย 1 ตัวซ้ำ n(A ∪ B) = 6. 2^6"
        } // Wait, real logic: n(AUB) = n(A)+n(B)-n(AnB). To maximize n(AUB), minimize n(AnB). Since AnB != empty, min n(AnB) = 1. So n(AUB) = 3+4-1 = 6. Power set size = 2^6.
    ],
    "8": [
        {
            question: "จงหาค่าของ lim (x → 2) (x² - 4) / (x - 2)",
            options: ["2", "4", "0", "หาค่าไม่ได้"],
            answer: 1,
            explanation: "แยกตัวประกอบ x² - 4 = (x-2)(x+2). ตัด (x-2) ทิ้ง จะเหลือ x+2. แทนค่า x=2 จะได้ 2+2 = 4"
        }
    ]
};

export default function QuizPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const questions = quizData[id] || [];

    const [currentIdx, setCurrentIdx] = useState(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    if (questions.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-2xl font-bold">ยังไม่มีแบบฝึกหัดสำหรับบทนี้</h1>
                <Link href={`/chapters/${id}`} className="mt-8 inline-block text-primary hover:underline">กลับไปหน้าเนื้อหา</Link>
            </div>
        );
    }

    const q = questions[currentIdx];

    const handleConfirm = () => {
        if (selected === q.answer) setScore(score + 1);
        setIsConfirmed(true);
    };

    const handleNext = () => {
        if (currentIdx < questions.length - 1) {
            setCurrentIdx(currentIdx + 1);
            setSelected(null);
            setIsConfirmed(false);
        } else {
            setIsFinished(true);
            // Save progress to localStorage for Dashboard
            const savedProgress = JSON.parse(localStorage.getItem('tuturkub_progress') || '{}');
            savedProgress[id] = Math.max(savedProgress[id] || 0, (score / questions.length) * 100);
            localStorage.setItem('tuturkub_progress', JSON.stringify(savedProgress));
        }
    };

    if (isFinished) {
        return (
            <div className="container mx-auto max-w-2xl px-6 py-24 text-center">
                <div className="glass-card p-12">
                    <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7"></path></svg>
                    </div>
                    <h1 className="text-3xl font-bold mb-2">เรียบร้อย!</h1>
                    <p className="text-zinc-500 mb-8">คุณทำแบบฝึกหัดบทนี้เสร็จสิ้นแล้ว</p>
                    <div className="text-6xl font-black text-primary mb-2">{score}/{questions.length}</div>
                    <p className="font-bold text-lg mb-8">คะแนนที่คุณได้</p>

                    <div className="flex flex-col gap-4">
                        <Link href="/dashboard" className="w-full rounded-xl bg-primary py-4 text-white font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                            ไปดูความคืบหน้าที่แดชบอร์ด
                        </Link>
                        <Link href={`/chapters/${id}`} className="w-full rounded-xl bg-secondary py-4 font-bold hover:bg-secondary/80 transition-all">
                            กลับไปทบทวนเนื้อหา
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-3xl px-6 py-12">
            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-xl font-bold">แบบฝึกหัด: {id === "1" ? "เซต" : "แคลคูลัส"}</h1>
                <span className="text-sm font-medium text-zinc-500">ข้อที่ {currentIdx + 1} จาก {questions.length}</span>
            </div>

            <div className="mb-4 h-2 w-full rounded-full bg-secondary overflow-hidden">
                <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
            </div>

            <div className="glass-card p-10 mb-8">
                <div className="mb-8 text-xl font-bold leading-relaxed">
                    {q.question.includes('$') || q.question.includes('\\') ? <MathRenderer formula={q.question} displayMode={false} /> : q.question}
                </div>

                <div className="grid gap-4">
                    {q.options.map((option: string, idx: number) => (
                        <button
                            key={idx}
                            disabled={isConfirmed}
                            onClick={() => setSelected(idx)}
                            className={`flex items-center justify-between rounded-xl border-2 p-5 text-left transition-all ${selected === idx
                                    ? isConfirmed
                                        ? idx === q.answer ? "border-green-500 bg-green-50 dark:bg-green-950/20" : "border-red-500 bg-red-50 dark:bg-red-950/20"
                                        : "border-primary bg-primary/5 shadow-md"
                                    : isConfirmed && idx === q.answer
                                        ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                                        : "border-card-border hover:border-primary/50"
                                }`}
                        >
                            <span className="font-medium">{option}</span>
                            {isConfirmed && idx === q.answer && <svg className="text-green-500" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m12 5 7 7-7 7"></path></svg>}
                        </button>
                    ))}
                </div>

                {isConfirmed && (
                    <div className={`mt-8 rounded-xl p-6 ${selected === q.answer ? "bg-green-50 text-green-800 dark:bg-green-950/20 dark:text-green-200" : "bg-red-50 text-red-800 dark:bg-red-950/20 dark:text-red-200"}`}>
                        <p className="font-bold mb-2">{selected === q.answer ? "ถูกต้อง! 🎉" : "ยังไม่ถูกนะ ลองดูเฉลยด้านล่างครับ"}</p>
                        <p className="text-sm leading-relaxed">{q.explanation}</p>
                    </div>
                )}
            </div>

            <div className="flex justify-end">
                {!isConfirmed ? (
                    <button
                        disabled={selected === null}
                        onClick={handleConfirm}
                        className="rounded-xl bg-primary px-10 py-4 font-bold text-white shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:opacity-50 transition-all"
                    >
                        ยืนยันคำตอบ
                    </button>
                ) : (
                    <button
                        onClick={handleNext}
                        className="rounded-xl bg-zinc-900 px-10 py-4 font-bold text-white shadow-lg hover:bg-black transition-all dark:bg-primary"
                    >
                        {currentIdx < questions.length - 1 ? "ข้อถัดไป" : "ดูผลลัพธ์"}
                    </button>
                )}
            </div>
        </div>
    );
}
