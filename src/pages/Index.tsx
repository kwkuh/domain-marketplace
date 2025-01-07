import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-primary/5 to-secondary/5">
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
  );
};

export default Index;