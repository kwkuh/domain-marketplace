import { FC, useState, useEffect } from "react";
import { ShoppingBag, Sparkles, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

export const HeroSection: FC = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignupClick = () => {
    navigate("/register");
  };

  return (
    <section className="container mx-auto px-4 py-12 md:py-20 flex flex-col items-center text-center animate-fade-up">
      <div className="text-6xl md:text-8xl mb-8 transform hover:scale-110 transition-transform duration-300 cursor-pointer space-y-4">
        <div className="flex justify-center items-center gap-4">
          <span className="animate-bounce">🛍️</span>
          <ShoppingBag className="w-24 h-24 text-primary animate-pulse" />
          <span className="animate-bounce">💫</span>
        </div>
      </div>
      <div className="relative">
        <h1 className="text-4xl md:text-7xl font-black mb-6 bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#8B5CF6] bg-clip-text text-transparent drop-shadow-xl animate-text">
          Selamat Datang di jual.in
        </h1>
        <div className="absolute inset-0 blur-xl opacity-30 bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#8B5CF6] -z-10"></div>
      </div>
      <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl leading-relaxed">
        Platform terbaik untuk membuat link produk dengan template pesan WhatsApp{" "}
        <span className="font-bold text-primary inline-flex items-center">
          gratis <Sparkles className="w-5 h-5 ml-1" />
        </span>
      </p>
      
      {!session && (
        <div className="mt-4">
          <Button
            onClick={handleSignupClick}
            className="bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] hover:from-[#7C3AED] hover:to-[#C026D3] text-white px-8 py-6 rounded-xl text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <UserPlus className="w-6 h-6" />
            Daftar untuk Custom Link
          </Button>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Daftar sekarang untuk mendapatkan custom link untuk produk Anda!
          </p>
        </div>
      )}
    </section>
  );
};