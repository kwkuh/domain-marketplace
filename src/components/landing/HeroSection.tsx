import { FC } from "react";

export const HeroSection: FC = () => {
  return (
    <section className="container mx-auto px-4 py-20 flex flex-col items-center text-center animate-fade-up">
      <div className="text-6xl mb-6">💬🛍️</div>
      <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
        WhatsApp Shop Builder untuk Bisnis Anda
      </h1>
      <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
        Buat toko WhatsApp profesional dalam hitungan menit. Kelola semua produk Anda dengan satu nomor WhatsApp.
      </p>
    </section>
  );
};