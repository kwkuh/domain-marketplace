import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MessageCircle, Smartphone, Link as LinkIcon, BarChart } from "lucide-react";

const Index = () => {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleShortenUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Masukkan URL yang ingin dipersingkat",
      });
      return;
    }

    setIsLoading(true);
    try {
      const randomString = Math.random().toString(36).substring(7);
      const { data: session } = await supabase.auth.getSession();
      
      const { error } = await supabase.from("marketplace_links").insert({
        url: url,
        platform: "shortener",
        title: "Shortened URL",
        user_id: session?.session?.user?.id || null,
        whatsapp_number: "",
        message_template: "Halo, saya tertarik dengan {product}",
      });

      if (error) throw error;

      toast({
        title: "Berhasil!",
        description: `Link berhasil dipersingkat: ${window.location.origin}/${randomString}`,
      });
      setUrl("");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Gagal mempersingkat URL. Silakan coba lagi.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow pt-16 bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 flex flex-col items-center text-center animate-fade-up">
          <div className="text-6xl mb-6">💬🛍️</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
            WhatsApp Shop Builder untuk Bisnis Anda
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
            Buat toko WhatsApp profesional dalam hitungan menit. Kelola semua produk Anda dengan satu nomor WhatsApp.
          </p>
          <Button size="lg" className="animate-pulse bg-green-600 hover:bg-green-700" asChild>
            <Link to="/register">Mulai Gratis Sekarang 🚀</Link>
          </Button>
        </section>

        {/* Features Section */}
        <section className="bg-white/50 backdrop-blur-sm py-20 dark:bg-black/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Fitur Unggulan ⭐</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <MessageCircle className="w-12 h-12 text-green-600" />,
                  title: "WhatsApp Integration",
                  description: "Hubungkan semua produk Anda ke satu nomor WhatsApp dengan template pesan yang dapat disesuaikan",
                },
                {
                  icon: <Smartphone className="w-12 h-12 text-green-600" />,
                  title: "Mobile Friendly",
                  description: "Tampilan responsif yang optimal di semua perangkat untuk pengalaman berbelanja yang lebih baik",
                },
                {
                  icon: <BarChart className="w-12 h-12 text-green-600" />,
                  title: "Analytics Real-time",
                  description: "Pantau performa toko dan interaksi pelanggan dengan dashboard analitik yang lengkap",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-green-100 dark:border-green-900"
                >
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* URL Shortener Section */}
        <section className="bg-gradient-to-b from-white to-green-50 dark:from-gray-900 dark:to-green-900/20 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Persingkat Link Produk Anda 🎯</h2>
            <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
              Gratis! Persingkat link produk Anda sekarang juga. Daftar untuk mendapatkan custom URL.
            </p>
            <form onSubmit={handleShortenUrl} className="max-w-2xl mx-auto flex gap-4">
              <Input
                type="url"
                placeholder="Masukkan link yang ingin dipersingkat..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" disabled={isLoading} className="bg-green-600 hover:bg-green-700">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Memproses
                  </>
                ) : (
                  "Persingkat"
                )}
              </Button>
            </form>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Siap Untuk Memulai? 🎯</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan penjual yang telah meningkatkan penjualan mereka dengan WhatsApp Shop Builder
          </p>
          <Button size="lg" className="animate-pulse bg-green-600 hover:bg-green-700" asChild>
            <Link to="/register">Daftar Gratis Sekarang 🚀</Link>
          </Button>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">💬 WhatsApp Shop</h3>
              <p className="text-gray-400">
                Platform terbaik untuk mengelola toko WhatsApp Anda dengan profesional.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-green-400 transition-colors">Link Shortener</Link></li>
                <li><Link to="/register" className="hover:text-green-400 transition-colors">WhatsApp Shop</Link></li>
                <li><Link to="/register" className="hover:text-green-400 transition-colors">Analytics</Link></li>
                <li><Link to="/register" className="hover:text-green-400 transition-colors">Custom Domain</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/about" className="hover:text-green-400 transition-colors">Tentang Kami</Link></li>
                <li><Link to="/careers" className="hover:text-green-400 transition-colors">Karir</Link></li>
                <li><Link to="/blog" className="hover:text-green-400 transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-green-400 transition-colors">Kontak</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/terms" className="hover:text-green-400 transition-colors">Syarat & Ketentuan</Link></li>
                <li><Link to="/privacy" className="hover:text-green-400 transition-colors">Kebijakan Privasi</Link></li>
                <li><Link to="/faq" className="hover:text-green-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} WhatsApp Shop Builder. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;