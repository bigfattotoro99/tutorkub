"use client";

import { useState, useRef, useEffect } from "react";

export default function GearChatPage() {
    const [messages, setMessages] = useState([
        { role: "assistant", content: "สวัสดีครับ! ผมคือ Gear ติวเตอร์คณิตศาสตร์ส่วนตัวของคุณ มีโจทย์ข้อไหนสงสัย หรืออยากให้สรุปบทเรียนไหนให้ฟัง ถามมาได้เลยครับ" },
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const [isTyping, setIsTyping] = useState(false);

    const handleSend = () => {
        if (!input.trim() || isTyping) return;

        const userMessage = { role: "user", content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        // Simulated natural AI response logic
        setTimeout(() => {
            let response = "";
            const lowerInput = input.toLowerCase();

            const greetings = ["สวัสดี", "hello", "hi", "หวัดดี", "ไฮ"];
            const hardTopics = ["ยาก", "เหนื่อย", "ไม่เข้าใจ", "ท้อ", "ขี้เกียจ"];

            if (greetings.some(g => lowerInput.includes(g))) {
                const responses = [
                    "สวัสดีครับ! วันนี้พร้อมจะพิชิตสนามสอบคณิตศาสตร์ไปกับ Gear หรือยังครับ?",
                    "สวัสดีครับผม! มีโจทย์ข้อไหนที่อยากให้ผมช่วยดู หรืออยากให้ติวเรื่องอะไรเป็นพิเศษไหมครับ?",
                    "หวัดดีครับ! Gear พร้อมสแตนด์บายช่วยน้องเสมอ มีอะไรสงสัยถามได้เลยนะ"
                ];
                response = responses[Math.floor(Math.random() * responses.length)];
            } else if (hardTopics.some(t => lowerInput.includes(t))) {
                response = "ผมเข้าใจเลยครับว่าคณิตศาสตร์บางทีมันก็ดูซับซ้อนและน่าเหนื่อยใจ แต่อย่าเพิ่งท้อนะ! ลองเริ่มจากจุดเล็กๆ ที่เราเข้าใจก่อน แล้วค่อยต่อยอดไป ผมจะคอยช่วยอยู่ตรงนี้เอง สู้ๆ ครับ!";
            } else if (lowerInput.includes("เซต")) {
                response = "เรื่อง 'เซต' (Sets) ผมมี 'ชีทสรุปสูตรลัด' และวิดีโอติวเข้มในหน้าเนื้อหาด้วยนะ น้องลองกดเข้าไปดูที่เมนู 'บทเรียน > เซต' ได้เลย มีสูตร n(A ∪ B) และเทคนิคแผนภาพเวนน์ที่ออกสอบบ่อยมากครับ";
            } else if (lowerInput.includes("แคลคูลัส") || lowerInput.includes("diff") || lowerInput.includes("ลิมิต")) {
                response = "แคลคูลัสเป็นบทที่เก็บคะแนนได้เยอะถ้าแม่นหลักการครับ ในแอปของเรามี 'แบบฝึกหัดท้ายบท' ที่จำลองโจทย์ A-Level ไว้ด้วยนะ น้องลองไปทำดูหรือยัง? ถ้าทำเสร็จแล้วคะแนนจะไปโชว์ที่ 'แดชบอร์ด' ให้ผมช่วยวิเคราะห์ต่อได้ครับ";
            } else if (lowerInput.includes("ชีท") || lowerInput.includes("เอกสาร") || lowerInput.includes("โหลด")) {
                response = "น้องสามารถดาวน์โหลดชีทสรุป PDF ได้ที่หน้าของแต่ละบทเรียนเลยครับ จะมีปุ่ม 'ดาวน์โหลดชีทสรุป' สีเหลืองส้มเด่นๆ อยู่มุมขวาบนครับผม";
            } else if (lowerInput.includes("วิดีโอ") || lowerInput.includes("คลิป") || lowerInput.includes("ติว")) {
                response = "ผมรวบรวมวิดีโอติวคุณภาพจาก YouTube ไว้ให้แล้วในหน้าเนื้อหาแต่ละบทครับ น้องเลือกบทที่สนใจแล้วเลื่อนลงมาด้านล่างสุดได้เลยครับ";
            } else if (lowerInput.includes("คะแนน") || lowerInput.includes("สอบ")) {
                response = "สำหรับการสอบ A-Level คณิตศาสตร์ 1 คะแนนเต็มคือ 100 คะแนนครับ ข้อสอบจะเน้นการประยุกต์ใช้ความรู้ (Applied Math) มากขึ้นตามแนวทาง สสวท. ผมแนะนำให้เน้นบทที่ออกเยอะๆ อย่าง แคลคูลัส สถิติ และฟังก์ชันเอกซ์โพเนนเชียลครับ";
            } else if (lowerInput.includes("ขอบคุณ")) {
                response = "ยินดีเสมอครับ! ได้ช่วยน้องเรียนเก่งขึ้น Gear ก็มีความสุขแล้ว มีอะไรถามได้ตลอดเลยนะ";
            } else {
                response = "อืมม เป็นคำถามที่น่าสนใจครับ! ในมุมมองของคณิตศาสตร์ประยุกต์ตามแนว สสวท. เรามองเรื่องนี้ได้หลายแบบเลย น้องพอจะขยายความเพิ่มอีกนิดได้ไหมครับว่าสงสัยตรงส่วนไหนเป็นพิเศษ จะได้ช่วยอธิบายให้ตรงจุดที่สุดครับ";
            }

            setMessages((prev) => [...prev, { role: "assistant", content: response }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="flex h-[calc(100vh-4rem)] flex-col bg-slate-50 dark:bg-slate-950">
            <div className="border-b border-card-border bg-white/50 px-6 py-4 backdrop-blur-sm dark:bg-black/50">
                <div className="container mx-auto flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 8-9.04 9.06a2.82 2.82 0 1 0 3.98 3.98L16 12"></path><circle cx="17" cy="7" r="5"></circle></svg>
                    </div>
                    <div>
                        <h2 className="text-lg font-bold leading-none">Gear</h2>
                        <p className="text-sm text-green-500 font-medium">Online • ติวเตอร์ AI</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
                <div className="container mx-auto space-y-6 max-w-4xl">
                    {messages.map((m, idx) => (
                        <div key={idx} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div
                                className={`max-w-[80%] rounded-2xl px-5 py-3 shadow-sm ${m.role === "user"
                                    ? "bg-primary text-white"
                                    : "glass-card text-foreground"
                                    }`}
                            >
                                <p className="whitespace-pre-wrap leading-relaxed">{m.content}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="glass-card rounded-2xl px-5 py-3 shadow-sm italic text-zinc-400 text-sm">
                                Gear กำลังพิมพ์...
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            <div className="border-t border-card-border bg-white/50 p-6 backdrop-blur-sm dark:bg-black/50">
                <div className="container mx-auto max-w-4xl">
                    <div className="relative flex items-center">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                            placeholder="พิมพ์คำถามคณิตศาสตร์ที่นี่..."
                            className="w-full rounded-2xl border border-card-border bg-white px-6 py-4 pr-24 shadow-sm outline-none focus:border-primary dark:bg-zinc-900"
                        />
                        <button
                            onClick={handleSend}
                            className="absolute right-2 rounded-xl bg-primary px-6 py-2.5 font-bold text-white transition-all hover:bg-primary/90"
                        >
                            ส่ง
                        </button>
                    </div>
                    <p className="mt-3 text-center text-xs text-zinc-500">
                        Geat อาจจะให้ข้อมูลผิดพลาดได้ โปรดตรวจสอบความถูกต้องของสูตรเสมอ
                    </p>
                </div>
            </div>
        </div>
    );
}
