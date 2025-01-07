import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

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
      <div className="flex-grow pt-16 bg-gradient-to-b from-primary/5 to-secondary/5">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 flex flex-col items-center text-center animate-fade-up">
          <div className="text-6xl mb-6">🔗✨</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Satu Link untuk Semua Toko Online Anda
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl">
            Bagikan semua link marketplace Anda dalam satu halaman yang menarik. Hubungkan dengan pelanggan di Shopee, TikTok Shop, Tokopedia, dan banyak lagi.
          </p>
          <Button size="lg" asChild className="animate-pulse">
            <Link to="/register">Buat Halaman Toko Anda 🚀</Link>
          </Button>
        </section>

        {/* URL Shortener Section */}
        <section className="bg-white/50 backdrop-blur-sm py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Persingkat Link Anda 🎯</h2>
            <p className="text-center text-gray-600 mb-8">
              Gratis! Persingkat link Anda sekarang juga. Daftar untuk mendapatkan custom URL.
            </p>
            <form onSubmit={handleShortenUrl} className="max-w-2xl mx-auto flex gap-4">
              <Input
                type="url"
                placeholder="Masukkan link yang ingin dipersingkat..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-grow"
              />
              <Button type="submit" disabled={isLoading}>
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

        {/* Features Section */}
        <section className="bg-white/50 backdrop-blur-sm py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Mengapa Memilih jual.in? ⭐</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  emoji: "🔗",
                  title: "Semua Toko dalam Satu Link",
                  description: "Gabungkan semua link marketplace Anda dalam satu halaman yang mudah dibagikan",
                },
                {
                  emoji: "💼",
                  title: "Profil Profesional",
                  description: "Buat halaman branded yang mewakili bisnis Anda dengan tampilan profesional",
                },
                {
                  emoji: "📊",
                  title: "Pantau Performa",
                  description: "Dapatkan wawasan tentang bagaimana pelanggan berinteraksi dengan link Anda",
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-6 bg-white/80 backdrop-blur rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <div className="text-4xl mb-4">{feature.emoji}</div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Siap Untuk Memulai? 🎯</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan penjual yang telah meningkatkan penjualan mereka dengan jual.in
          </p>
          <Button size="lg" asChild className="animate-pulse">
            <Link to="/register">Daftar Gratis Sekarang 🚀</Link>
          </Button>
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">🛍️ jual.in</h3>
              <p className="text-gray-400">
                Platform terbaik untuk menghubungkan semua toko online Anda dalam satu link.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/" className="hover:text-white transition-colors">Link Shortener</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Bio Link</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Analytics</Link></li>
                <li><Link to="/register" className="hover:text-white transition-colors">Custom Domain</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">Tentang Kami</Link></li>
                <li><Link to="/careers" className="hover:text-white transition-colors">Karir</Link></li>
                <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Kontak</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/terms" className="hover:text-white transition-colors">Syarat & Ketentuan</Link></li>
                <li><Link to="/privacy" className="hover:text-white transition-colors">Kebijakan Privasi</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} jual.in. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;