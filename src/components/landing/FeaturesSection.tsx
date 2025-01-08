import { FC } from "react";
import { MessageCircle, Link as LinkIcon, Zap } from "lucide-react";

export const FeaturesSection: FC = () => {
  return (
    <section className="bg-gradient-to-b from-[#8B5CF6]/5 to-transparent backdrop-blur-sm py-12 md:py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8 md:mb-12 bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] bg-clip-text text-transparent">
          Selamat Datang di jual.in ⭐
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              icon: <MessageCircle className="w-10 h-10 md:w-12 md:h-12 text-[#8B5CF6]" />,
              title: "Template Pesan",
              description: "Buat template pesan WhatsApp yang dapat disesuaikan untuk setiap produk",
            },
            {
              icon: <LinkIcon className="w-10 h-10 md:w-12 md:h-12 text-[#8B5CF6]" />,
              title: "Domain jual.in",
              description: "Dapatkan link produk dengan domain jual.in yang mudah diingat",
            },
            {
              icon: <Zap className="w-10 h-10 md:w-12 md:h-12 text-[#8B5CF6]" />,
              title: "Gratis",
              description: "Langsung buat link produk tanpa perlu login. Selamanya gratis!",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-6 md:p-8 bg-white dark:bg-gray-800 rounded-xl shadow-[8px_8px_0px_0px_rgba(139,92,246,0.3)] border-4 border-[#8B5CF6] hover:shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)] transition-all transform hover:translate-x-1 hover:translate-y-1"
            >
              <div className="mb-4 bg-[#8B5CF6]/10 p-4 rounded-xl border-4 border-[#8B5CF6] shadow-[4px_4px_0px_0px_rgba(139,92,246,0.3)]">{feature.icon}</div>
              <h3 className="text-xl md:text-2xl font-black mb-3 text-[#8B5CF6]">{feature.title}</h3>
              <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg font-bold">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};