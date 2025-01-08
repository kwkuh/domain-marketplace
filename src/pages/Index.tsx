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
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";

const Index = () => {
  const [links, setLinks] = useState<any[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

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
          <Button
            onClick={() => navigate("/register")}
            className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] hover:from-[#7C3AED] hover:to-[#C026D3] text-white px-8 py-6 rounded-xl text-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <UserPlus className="w-6 h-6" />
            Daftar untuk Custom Link
          </Button>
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