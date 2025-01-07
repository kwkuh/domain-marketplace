import { FC } from "react";
import { Sparkles } from "lucide-react";

export const HeroSection: FC = () => {
  return (
    <section className="container mx-auto px-4 py-12 md:py-20 flex flex-col items-center text-center animate-fade-up">
      <div className="text-6xl md:text-7xl mb-6 transform hover:scale-110 transition-transform duration-300 cursor-pointer">
        💫 🛍️ ✨
      </div>
      <h1 className="text-3xl md:text-6xl font-black mb-6 bg-gradient-to-r from-green-400 via-green-500 to-green-600 bg-clip-text text-transparent drop-shadow-xl">
        Buat Link WhatsApp untuk Produk Anda
      </h1>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
        Buat link produk dengan template pesan WhatsApp secara{" "}
        <span className="font-bold text-green-500 inline-flex items-center">
          gratis <Sparkles className="w-5 h-5 ml-1" />
        </span>
        . Tanpa perlu login atau registrasi.
      </p>
    </section>
  );
};