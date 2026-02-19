import { Play, Bot, ShoppingBag, Send, Youtube } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  const links = [
    {
      name: 'Talaffuz Pro kursi',
      url: 'https://t.me/englishwithSanatbek',
      icon: <Play className="w-6 h-6" />
    },
    {
      name: 'Ravon AI Bot',
      url: 'https://t.me/RavonBot',
      icon: <Bot className="w-6 h-6" />
    },
    {
      name: 'Qars-Qurs (Milliy shirinliklar)',
      url: 'https://qars-qurs.uz',
      icon: <ShoppingBag className="w-6 h-6" />
    },
    {
      name: 'Telegram kanalim',
      url: 'https://t.me/kanal_link',
      icon: <Send className="w-6 h-6" />
    },
    {
      name: 'YouTube darslar',
      url: 'https://youtube.com/c/...',
      icon: <Youtube className="w-6 h-6" />
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-100 to-slate-200 flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8">

      {/* 1. Profil bo'limi */}
      <div className="flex flex-col items-center mb-10">
        <div className="w-28 h-28 rounded-full overflow-hidden mb-4 shadow-xl border-4 border-white bg-white relative flex items-center justify-center">
          <Image
            src="/profile.png"
            alt="San'atbek teacher"
            fill
            className="object-cover"
          />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          San'atbek teacher
        </h1>
        <p className="text-base sm:text-lg text-gray-600 font-medium text-center">
          English Tutor & Entrepreneur
        </p>
      </div>

      {/* 2. Link Tugmalari bo'limi */}
      <div className="w-full max-w-[500px] flex flex-col gap-4 mb-16">
        {links.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center p-4 bg-white/80 backdrop-blur-sm rounded-xl shadow-[0_4px_15px_-3px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] border border-gray-100/50"
          >
            {/* Ikonka hududi */}
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-700 group-hover:bg-slate-800 group-hover:text-white transition-colors duration-300 shadow-sm shrink-0">
              {link.icon}
            </div>
            {/* Matn hududi */}
            <span className="ml-5 font-semibold text-gray-800 text-lg">
              {link.name}
            </span>
          </a>
        ))}
      </div>

      {/* 3. Footer qismi */}
      <footer className="mt-auto text-center">
        <p className="text-sm text-gray-400 font-medium">
          Created by San'atbek teacher
        </p>
      </footer>

    </main>
  );
}
