import { FC } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Settings: FC = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut();
      toast.success("Berhasil keluar");
      navigate("/login");
    } catch (error) {
      toast.error("Gagal keluar: " + error.message);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-bold mb-6">Pengaturan</h2>
          
          <div className="space-y-6">
            <div className="pb-6 border-b">
              <h3 className="text-lg font-medium mb-2">Keamanan Akun</h3>
              <p className="text-gray-500 mb-4">
                Kelola pengaturan keamanan akun Anda
              </p>
              <Button variant="outline" onClick={() => toast.info("Fitur akan segera hadir!")}>
                Ubah Password
              </Button>
            </div>

            <div className="pb-6 border-b">
              <h3 className="text-lg font-medium mb-2">Notifikasi</h3>
              <p className="text-gray-500 mb-4">
                Atur preferensi notifikasi Anda
              </p>
              <Button variant="outline" onClick={() => toast.info("Fitur akan segera hadir!")}>
                Pengaturan Notifikasi
              </Button>
            </div>

            <div>
              <h3 className="text-lg font-medium text-red-600 mb-2">Zona Berbahaya</h3>
              <p className="text-gray-500 mb-4">
                Tindakan ini tidak dapat dibatalkan
              </p>
              <Button variant="destructive" onClick={handleSignOut}>
                Keluar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;