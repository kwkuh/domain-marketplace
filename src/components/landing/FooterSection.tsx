import { FC } from "react";
import { ShoppingBag } from "lucide-react";

export const FooterSection: FC = () => {
  return (
    <footer className="bg-gradient-to-b from-[#8B5CF6] to-[#D946EF] text-white py-8 md:py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6 md:mb-8">
          <div className="flex items-center justify-center gap-2 text-2xl md:text-3xl font-black mb-4">
            <ShoppingBag className="w-8 h-8 md:w-10 md:h-10" />
            jual.in
          </div>
          <p className="text-lg md:text-xl font-bold max-w-2xl mx-auto border-4 border-white p-4 rounded-xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white/10 backdrop-blur-sm">
            Platform gratis untuk membuat link produk dengan template pesan WhatsApp
          </p>
        </div>
        <div className="border-t-4 border-white/20 mt-6 md:mt-8 pt-6 md:pt-8 text-center">
          <p className="font-bold text-sm md:text-base">&copy; {new Date().getFullYear()} jual.in - Semua Hak Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};