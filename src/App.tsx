import { useState } from "react";
import { AIChat } from "./components/AIChat";
import { PropertyList } from "./components/PropertyList";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  const handleAIAction = () => {
    console.log(
      "هوش مصنوعی پاسخ داد؛ در اینجا میتوان لیست املاک را فیلتر کرد یا لودینگ گذاشت.",
    );
  };

  return (
    <div
      className={`${darkMode ? "dark" : ""} min-h-screen transition-colors duration-200`}
    >
      <div className='bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 min-h-screen pb-12 font-sans'>
        {/* هدر بالایی مینی‌مال */}
        <header className='w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-md sticky top-0 z-50 transition-colors'>
          <div className='max-w-6xl mx-auto px-4 h-16 flex items-center justify-between'>
            {/* دکمه تم چنجر */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className='p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:opacity-80 transition-opacity text-sm font-medium'
            >
              {darkMode ? "☀️ حالت روز" : "🌙 حالت شب"}
            </button>

            {/* لوگو برند */}
            <div className='flex items-center gap-2'>
              <span className='font-black text-lg bg-clip-text text-transparent bg-linear-to-l from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400'>
                Divar AI | املاک مهدی دریس کردان
              </span>
            </div>
          </div>
        </header>

        {/* بخش چت اول (AI-First) */}
        <main className='max-w-6xl mx-auto px-4 pt-8 md:pt-12 space-y-12'>
          <section className='text-center space-y-3'>
            <h1
              className='text-2xl md:text-4xl font-extrabold tracking-tight'
              dir='rtl'
            >
              جستجوی ملک در ایران با قدرت هوش مصنوعی
            </h1>
            <p
              className='text-sm md:text-base text-zinc-500 dark:text-zinc-400'
              dir='rtl'
            >
              بدون نیاز به گشتن بین هزاران آگهی فیک، با هوش مصنوعی چت کنید تا
              خانه واقعی را برایتان پیدا کند.
            </p>
          </section>

          {/* کامپوننت چت */}
          <section className='px-1 md:px-0'>
            <AIChat onAIAction={handleAIAction} />
          </section>

          <hr className='border-zinc-200 dark:border-zinc-800 max-w-3xl mx-auto' />

          {/* کامپوننت لیست املاک در پایین */}
          <section>
            <PropertyList />
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
