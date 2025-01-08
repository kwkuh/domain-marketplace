import { FC } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";

export const HeroSection: FC = () => {
  return (
    <section className="container mx-auto px-4 py-8 md:py-20 flex flex-col items-center text-center animate-fade-up">
      <div className="text-4xl sm:text-6xl md:text-8xl mb-6 md:mb-8 transform hover:scale-110 transition-transform duration-300 cursor-pointer space-y-4">
        <div className="flex justify-center items-center gap-2 md:gap-4 flex-wrap">
          <span className="animate-bounce shadow-[5px_5px_0px_0px_rgba(0,0,0)] border-4 border-black rounded-xl p-2">🛍️</span>
          <ShoppingBag className="w-16 h-16 md:w-24 md:h-24 text-[#8B5CF6] animate-pulse shadow-[8px_8px_0px_0px_rgba(139,92,246,0.3)] border-4 border-[#8B5CF6] rounded-xl p-4" />
          <span className="animate-bounce shadow-[5px_5px_0px_0px_rgba(0,0,0)] border-4 border-black rounded-xl p-2">💫</span>
        </div>
      </div>
      <div className="relative">
        <h1 className="text-3xl sm:text-4xl md:text-7xl font-black mb-6 bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#8B5CF6] bg-clip-text text-transparent drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)] tracking-tighter">
          Selamat Datang di jual.in
        </h1>
        <div className="absolute inset-0 blur-xl opacity-30 bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#8B5CF6] -z-10"></div>
      </div>
      <p className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 dark:text-gray-200 mb-6 md:mb-8 max-w-3xl leading-relaxed border-4 border-black dark:border-white p-4 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white/80 dark:bg-black/80 backdrop-blur-sm">
        Satu link satu produk{" "}
        <span className="font-black text-[#8B5CF6] inline-flex items-center">
          gratis <Sparkles className="w-4 h-4 md:w-5 md:h-5 ml-1" />
        </span>
      </p>
      <p className="text-base md:text-lg font-bold text-gray-700 dark:text-gray-300 max-w-2xl border-4 border-black dark:border-white p-4 rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white/80 dark:bg-black/80 backdrop-blur-sm">
        Fokuskan promosi produk Anda dengan link khusus untuk setiap produk. Share link yang berbeda untuk produk yang berbeda, sehingga calon pembeli lebih fokus pada produk yang mereka minati.
      </p>
    </section>
  );
};