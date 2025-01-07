import { FC } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { LinkCard } from "@/components/LinkCard";
import { Plus } from "lucide-react";

const Dashboard: FC = () => {
  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not found");

      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (error) throw error;
      return data;
    },
  });

  const { data: links } = useQuery({
    queryKey: ["marketplace_links"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("marketplace_links")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);

      if (error) throw error;
      return data;
    },
  });

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">
                Selamat datang, {profile?.full_name || "Pengguna"}!
              </h1>
              <p className="text-gray-500">
                Kelola semua link marketplace Anda di satu tempat
              </p>
            </div>
            <Button asChild>
              <Link to="/dashboard/links">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Link
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-primary/5 rounded-lg">
              <h3 className="font-medium mb-1">Link Profil Anda</h3>
              <p className="text-sm text-gray-500">
                jual.in/{profile?.username}
              </p>
            </div>
            <div className="p-4 bg-primary/5 rounded-lg">
              <h3 className="font-medium mb-1">Total Link</h3>
              <p className="text-2xl font-bold">{links?.length || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">Link Terbaru</h2>
            <Button variant="ghost" asChild>
              <Link to="/dashboard/links">Lihat Semua</Link>
            </Button>
          </div>

          <div className="space-y-4">
            {links?.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Belum ada link yang ditambahkan
              </p>
            ) : (
              links?.map((link) => <LinkCard key={link.id} {...link} />)
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;