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
import { HeroSection } from "@/components/landing/HeroSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { AddLinkForm } from "@/components/landing/AddLinkForm";
import { LinksDisplay } from "@/components/landing/LinksDisplay";

const Index = () => {
  const [links, setLinks] = useState<any[]>([]);
  const { toast } = useToast();

  const handleAddLink = async (linkData: any) => {
    try {
      const { data, error } = await supabase
        .from("marketplace_links")
        .insert({
          ...linkData,
          user_id: null, // Since we're not using auth anymore
        })
        .select();

      if (error) throw error;

      setLinks([...(data || []), ...links]);
      toast({
        title: "Berhasil!",
        description: "Link berhasil ditambahkan",
      });
      
      return true;
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Gagal menambahkan link. Silakan coba lagi.",
      });
      return false;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow bg-gradient-to-b from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20">
        <HeroSection />
        <AddLinkForm onSubmit={handleAddLink} />
        <LinksDisplay links={links} />
        <FeaturesSection />
        <FooterSection />
      </div>
    </div>
  );
};

export default Index;