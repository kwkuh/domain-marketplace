import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MessageCircle, Smartphone, Link as LinkIcon, BarChart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LinkCard } from "@/components/LinkCard";

const Index = () => {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [messageTemplate, setMessageTemplate] = useState("Halo, saya tertarik dengan {product}");
  const [isLoading, setIsLoading] = useState(false);
  const [links, setLinks] = useState<any[]>([]);
  const { toast } = useToast();

  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !title || !whatsappNumber) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Mohon lengkapi semua field",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("marketplace_links")
        .insert({
          url: url,
          platform: "whatsapp",
          title: title,
          whatsapp_number: whatsappNumber,
          message_template: messageTemplate,
          user_id: null, // Since we're not using auth anymore
        })
        .select();

      if (error) throw error;

      setLinks([...(data || []), ...links]);
      toast({
        title: "Berhasil!",
        description: "Link berhasil ditambahkan",
      });
      
      // Reset form
      setUrl("");
      setTitle("");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Gagal menambahkan link. Silakan coba lagi.",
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
        </section>

        {/* Add Link Form Section */}
        <section className="bg-white/50 backdrop-blur-sm py-20 dark:bg-black/20">
          <div className="container mx-auto px-4 max-w-2xl">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6 text-center">Tambah Link Produk 🔗</h2>
              <form onSubmit={handleAddLink} className="space-y-4">
                <div>
                  <Label htmlFor="title">Nama Produk</Label>
                  <Input
                    id="title"
                    placeholder="Contoh: Sepatu Nike Air Max"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="url">Link Produk</Label>
                  <Input
                    id="url"
                    type="url"
                    placeholder="https://..."
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="whatsapp">Nomor WhatsApp</Label>
                  <Input
                    id="whatsapp"
                    placeholder="628123456789"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="template">Template Pesan</Label>
                  <Textarea
                    id="template"
                    placeholder="Gunakan {product} untuk nama produk"
                    value={messageTemplate}
                    onChange={(e) => setMessageTemplate(e.target.value)}
                  />
                </div>
                <Button type="submit" disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Memproses
                    </>
                  ) : (
                    "Tambah Link"
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </section>

        {/* Links Display Section */}
        {links.length > 0 && (
          <section className="py-20 container mx-auto px-4">
            <h2 className="text-2xl font-bold mb-6 text-center">Link Produk Anda 🛍️</h2>
            <div className="grid gap-4 max-w-2xl mx-auto">
              {links.map((link, index) => (
                <LinkCard
                  key={index}
                  title={link.title}
                  url={link.url}
                  whatsapp_number={link.whatsapp_number}
                  message_template={link.message_template}
                />
              ))}
            </div>
          </section>
        )}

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
                  <li>WhatsApp Shop</li>
                  <li>Analytics</li>
                  <li>Custom Domain</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Perusahaan</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Tentang Kami</li>
                  <li>Blog</li>
                  <li>Kontak</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Syarat & Ketentuan</li>
                  <li>Kebijakan Privasi</li>
                  <li>FAQ</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} WhatsApp Shop Builder. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;