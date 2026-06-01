import React, { useState, useRef, useEffect } from "react";
import { getAIResponse } from "../data/mockData";
import type { Message } from "../types";

interface AIChatProps {
  onAIAction: () => void;
}

export const AIChat: React.FC<AIChatProps> = ({ onAIAction }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "سلام! من دستیار هوشمند املاک شما هستم. ملک ایده‌آل خود، متراژ یا محدوده بودجه‌تان را بنویسید تا فایل‌های واقعی بازار را تحلیل کنم.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // شبیه‌سازی پاسخ هوش مصنوعی بعد از ۱ ثانیه
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "ai",
        text: getAIResponse(userMsg.text),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
      onAIAction(); // فعال کردن لود یا فیلتر فایل‌ها در پایین صفحه
    }, 1000);
  };

  return (
    <div className='w-full max-w-3xl mx-auto flex flex-col h-[450px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden transition-colors'>
      {/* هدر چت */}
      <div className='p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
          <div className='w-3 h-3 rounded-full bg-emerald-500 animate-pulse' />
          <span className='font-bold text-zinc-800 dark:text-zinc-100 text-sm md:text-base'>
            مشاور املاک هوشمند (AI)
          </span>
        </div>
      </div>

      {/* پیام‌ها */}
      <div className='flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin'>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] md:max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
              ${
                msg.sender === "user"
                  ? "bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 rounded-tl-none"
                  : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200 rounded-tr-none border border-zinc-200/50 dark:border-zinc-700/50"
              }`}
            >
              <p dir='rtl' className='text-right whitespace-pre-line'>
                {msg.text}
              </p>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* اینپوت ارسال پیام */}
      <form
        onSubmit={handleSend}
        className='p-3 bg-zinc-50 dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex gap-2'
      >
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='مثلا: آپارتمان ۷۰ متری در صادقیه...'
          dir='rtl'
          className='flex-1 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl px-4 py-3 text-sm border border-zinc-300 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-500 dark:focus:ring-zinc-400'
        />
        <button
          type='submit'
          className='bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-medium text-sm px-5 py-3 rounded-xl hover:opacity-90 transition-opacity active:scale-95'
        >
          بپرس
        </button>
      </form>
    </div>
  );
};
