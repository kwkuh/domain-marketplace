import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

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
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">{data.title}</h1>
      <p>{data.description}</p>
      {/* Add more shop data rendering as needed */}
    </div>
  );
};

export default Shop;
