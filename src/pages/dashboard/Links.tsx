import { FC, useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { LinkCard } from "@/components/LinkCard";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface LinkFormData {
  platform: string;
  url: string;
  title: string;
  whatsapp_number: string;
  message_template: string;
}

const Links: FC = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<LinkFormData>({
    platform: "",
    url: "",
    title: "",
    whatsapp_number: "",
    message_template: "",
  });

  const { data: links, isLoading } = useQuery({
    queryKey: ["marketplace_links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marketplace_links")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const addLinkMutation = useMutation({
    mutationFn: async (newLink: LinkFormData) => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

      const { data, error } = await supabase
        .from("marketplace_links")
        .insert([{
          ...newLink,
          user_id: user.id
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["marketplace_links"] });
      setFormData({ platform: "", url: "", title: "", whatsapp_number: "", message_template: "" });
      toast.success("Link berhasil ditambahkan!");
    },
    onError: (error) => {
      toast.error("Gagal menambahkan link: " + error.message);
    },
  });

  const deleteLinkMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("marketplace_links")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["marketplace_links"] });
      toast.success("Link berhasil dihapus!");
    },
    onError: (error) => {
      toast.error("Gagal menghapus link: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLinkMutation.mutate(formData);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
          <h2 className="text-2xl font-bold mb-4 text-green-700">Tambah Produk Baru</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1 text-green-700">Nomor WhatsApp</label>
                <Input
                  value={formData.whatsapp_number}
                  onChange={(e) =>
                    setFormData({ ...formData, whatsapp_number: e.target.value })
                  }
                  placeholder="628123456789"
                  required
                  className="border-green-200 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 text-green-700">Judul Produk</label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Contoh: Domain Premium"
                  required
                  className="border-green-200 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 text-green-700">URL Produk</label>
                <Input
                  value={formData.url}
                  onChange={(e) =>
                    setFormData({ ...formData, url: e.target.value })
                  }
                  placeholder="https://"
                  required
                  className="border-green-200 focus:ring-green-500"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1 text-green-700">Template Pesan</label>
                <textarea
                  value={formData.message_template}
                  onChange={(e) =>
                    setFormData({ ...formData, message_template: e.target.value })
                  }
                  placeholder="Halo, saya tertarik dengan {product}"
                  required
                  className="w-full rounded-md border border-green-200 focus:ring-green-500 p-2 min-h-[100px]"
                />
                <p className="text-sm text-green-600 mt-1">
                  Gunakan {'{product}'} untuk menyisipkan nama produk secara otomatis
                </p>
              </div>
            </div>
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Produk
            </Button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-green-100">
          <h2 className="text-2xl font-bold mb-4 text-green-700">Produk Saya</h2>
          {isLoading ? (
            <p>Loading...</p>
          ) : links?.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              Belum ada produk yang ditambahkan
            </p>
          ) : (
            <div className="space-y-4">
              {links?.map((link) => (
                <div key={link.id} className="relative group">
                  <LinkCard {...link} />
                  <Button
                    variant="destructive"
                    size="sm"
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => deleteLinkMutation.mutate(link.id)}
                  >
                    Hapus
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Links;