import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AlertCircle, Store, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { LinkCard } from "@/components/LinkCard";

const Shop = () => {
  const { username } = useParams();
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchShopData = async () => {
      try {
        const { data: links, error } = await supabase
          .from("marketplace_links")
          .select("*")
          .eq("title", username)
          .maybeSingle();

        if (error) throw error;
        
        if (!links) {
          setNotFound(true);
        } else {
          setData(links);
        }
      } catch (error) {
        console.error("Error fetching shop:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchShopData();
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary">Memuat...</div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Alert variant="destructive" className="max-w-md">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Link Tidak Ditemukan</AlertTitle>
          <AlertDescription>
            Maaf, link yang Anda cari tidak tersedia. Pastikan URL yang Anda masukkan benar atau kembali ke halaman utama.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-green-100/50 to-white dark:from-green-900/30 dark:via-green-800/20 dark:to-black/20">
      <div className="container max-w-2xl mx-auto px-4 py-12">
        {/* Header Section */}
        <div className="text-center mb-12 space-y-6 animate-fade-down">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 text-white shadow-xl">
            <Store className="w-10 h-10" />
          </div>
          <div className="space-y-3">
            <h1 className="text-4xl font-black bg-gradient-to-r from-green-600 via-green-500 to-emerald-400 bg-clip-text text-transparent animate-text">
              {data.title}
            </h1>
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-green-500" />
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Selamat datang di toko {data.title}
              </p>
              <Sparkles className="w-5 h-5 text-green-500" />
            </div>
          </div>
        </div>

        {/* Link Card Section */}
        <div className="space-y-4 animate-fade-up">
          <LinkCard
            title={data.title}
            url={data.url}
            whatsapp_number={data.whatsapp_number}
            message_template={data.message_template}
          />
        </div>

        {/* Footer Section */}
        <div className="mt-12 text-center text-sm text-gray-500 dark:text-gray-400 animate-fade-up">
          Dibuat dengan ❤️ menggunakan{" "}
          <a href="/" className="text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300 font-semibold">
            jual.in
          </a>
        </div>
      </div>
    </div>
  );
};

export default Shop;