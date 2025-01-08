import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { AddLinkForm } from "@/components/landing/AddLinkForm";
import { LinksDisplay } from "@/components/landing/LinksDisplay";
import { RecentLinks } from "@/components/landing/RecentLinks";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";

const Index = () => {
  const [links, setLinks] = useState<any[]>([]);
  const { toast } = useToast();

  const handleAddLink = async (linkData: any) => {
    try {
      const { data, error } = await supabase
        .from("marketplace_links")
        .insert({
          ...linkData,
          user_id: null,
        })
        .select();

      if (error) throw error;

      setLinks([...(data || []), ...links]);
      return true;
    } catch (error) {
      throw error;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-grow bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <div className="container max-w-md mx-auto p-4 mt-8">
          <div className="bg-white/80 backdrop-blur-md rounded-lg border p-6 shadow-sm mb-8">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-bold text-primary mb-2">Daftar Akun</h2>
              <p className="text-muted-foreground">
                Buat akun untuk mendapatkan custom link
              </p>
            </div>
            <Auth
              supabaseClient={supabase}
              appearance={{
                theme: ThemeSupa,
                variables: {
                  default: {
                    colors: {
                      brand: '#5B21B6',
                      brandAccent: '#4C1D95',
                    },
                  },
                },
              }}
              localization={{
                variables: {
                  sign_up: {
                    email_label: "Alamat Email",
                    password_label: "Kata Sandi",
                    button_label: "Daftar",
                    loading_button_label: "Mendaftar...",
                    social_provider_text: "Daftar dengan {{provider}}",
                    link_text: "Belum punya akun? Daftar",
                  },
                },
              }}
              view="sign_up"
              theme="light"
              providers={[]}
            />
          </div>
        </div>
        <HeroSection />
        <AddLinkForm onSubmit={handleAddLink} />
        <RecentLinks />
        <LinksDisplay links={links} />
        <FeaturesSection />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;